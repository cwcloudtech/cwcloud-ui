import axios from "../../utils/axios";
import type { Files } from "../../utils/memoryFs";
import type { Size } from "../../utils/terminalGrid";
import type { FromWorker, Press, ToWorker } from "./cwc.worker";

const HOME = "/home/cwc";
const CONFIG_DIR = `${HOME}/.cwc/`;
const ASSETS = `${process.env.PUBLIC_URL || ""}/web-cli`;
// Renewed a bit before the end, for the commands which last.
const KEY_MARGIN_MS = 60 * 1000;
export const INTERRUPTED = 130;

/** The files of the cli aren't in this build of the console. */
export class CwcMissingError extends Error {}

interface Key {
  id: number;
  secret: string;
  expiresAt: number;
}

export interface SessionOptions {
  provider?: string;
  region?: string;
  /** Changes with each release of the console, hence with the version of cwc. */
  version?: string;
}

interface Written {
  name: string;
  data: Uint8Array;
}

export interface RunHandlers {
  onOutput: (fd: number, text: string) => void;
  /** What the command wrote, besides its configuration. */
  onWritten: (files: Written[]) => void;
  /** A command that the interface runs takes the screen and the lines, then gives them back. */
  onCommand: (running: boolean) => void;
}

/** A command, in its worker. */
interface Program {
  worker: Worker;
  done: Promise<number>;
  stop: () => void;
}

const compile = async (url: string) => {
  const response = await fetch(url);
  // A server of single page applications answers its index.html for what it doesn't have.
  if (!response.ok || (response.headers.get("content-type") || "").includes("text/html")) {
    throw new CwcMissingError(`${url}: ${response.status}`);
  }
  if ((response.headers.get("content-type") || "").startsWith("application/wasm")) {
    return WebAssembly.compileStreaming(response);
  }
  return WebAssembly.compile(await response.arrayBuffer());
};

// One opened terminal: the module of cwc, its files, and its temporary API key. The key is
// only in memory, and it's never the token of the session of the console.
export class CwcSession {
  private readonly endpoint = (process.env.REACT_APP_APIURL || "").replace(/\/+$/, "");
  private readonly suffix: string;
  private module: Promise<WebAssembly.Module> | null = null;
  private key: Promise<Key> | null = null;
  private files: Files = {};
  private program: Program | null = null;
  /** The commands of the interface, and the one which has the screen. */
  private commands = new Map<number, Program>();
  private onScreen: Program | null = null;
  private stop: ((code: number) => void) | null = null;
  private closed = false;

  constructor({ provider, region, version }: SessionOptions) {
    this.suffix = version ? `?v=${encodeURIComponent(version)}` : "";
    // Default values which "cwc configure" can change, unlike environment variables.
    const config = Object.entries({ provider, region }).filter(([, value]) => value).map(([name, value]) => `${name} = ${value}\n`);
    this.files[`${CONFIG_DIR}config`] = new TextEncoder().encode(config.join(""));
    window.addEventListener("pagehide", this.revokeKey);
  }

  /** Downloads and compiles cwc, once. */
  load(): Promise<WebAssembly.Module> {
    if (!this.module) {
      const module = compile(`${ASSETS}/cwc.wasm${this.suffix}`);
      this.module = module;
      // the next command tries again
      module.catch(() => {
        if (this.module === module) this.module = null;
      });
    }
    return this.module;
  }

  private async getKey(): Promise<Key> {
    const current = this.key && (await this.key);
    if (current && current.expiresAt - KEY_MARGIN_MS > Date.now()) return current;
    this.revokeKey();
    const key = axios.post("/api_keys/web_cli").then(({ data }) => ({
      id: data.id, secret: data.secret_key, expiresAt: Date.now() + data.expires_in * 1000,
    }));
    this.key = key;
    key.catch(() => {
      if (this.key === key) this.key = null;
    });
    return key;
  }

  // The key deletes itself: it still works after a logout, and without the error toasts of axios.
  private revokeKey = () => {
    const key = this.key;
    this.key = null;
    key?.then(({ id, secret }) =>
      fetch(`${axios.defaults.baseURL}/api_keys/${id}`, {
        method: "DELETE", headers: { "X-Auth-Token": secret }, keepalive: true,
      })
    ).catch(() => {
      // never made, or it expires by itself
    });
  };

  /** Runs a command until its end, and gives its exit code. */
  async run(args: string[], size: Size, handlers: RunHandlers): Promise<number> {
    const interrupted = new Promise<number>((resolve) => {
      this.stop = resolve;
    });
    try {
      return await Promise.race([this.start(args, size, handlers), interrupted]);
    } finally {
      this.program?.stop();
      this.program = null;
      this.commands.forEach((command) => command.stop());
      this.commands.clear();
      this.onScreen = null;
      this.stop = null;
    }
  }

  private async start(args: string[], size: Size, handlers: RunHandlers): Promise<number> {
    const stop = this.stop;
    const [module, key] = await Promise.all([this.load(), this.getKey()]);
    // interrupted or closed meanwhile
    if (this.closed || this.stop !== stop) return INTERRUPTED;
    this.program = this.launch(module, key, args, handlers, size);
    return this.program.done;
  }

  private launch(module: WebAssembly.Module, key: Key, args: string[], handlers: RunHandlers, size?: Size): Program {
    const worker = new Worker(new URL("./cwc.worker.ts", import.meta.url));
    const decoders: Record<number, TextDecoder> = {};
    const before = this.files;
    let stop = () => {};

    const done = new Promise<number>((resolve, reject) => {
      stop = () => {
        worker.terminate();
        resolve(INTERRUPTED);
      };
      worker.onerror = (event) => reject(new Error(event.message || "worker"));
      worker.onmessage = ({ data: message }: MessageEvent<FromWorker>) => {
        if (message.type === "output") {
          const decoder = (decoders[message.fd] = decoders[message.fd] || new TextDecoder());
          handlers.onOutput(message.fd, decoder.decode(message.data, { stream: true }));
        } else if (message.type === "failure") {
          reject(new Error(message.message));
        } else if (message.type === "command") {
          this.runCommand(worker, message.id, message.onScreen, (own) => this.launch(module, key, ["cwc", ...message.args], own), handlers);
        } else if (message.type === "stopCommand") {
          this.commands.get(message.id)?.stop();
        } else {
          this.keep(before, message.files, handlers);
          resolve(message.code);
        }
      };
      const run: ToWorker = {
        type: "run", module, args, cwd: HOME, files: before, size,
        runtimeUrl: `${window.location.origin}${ASSETS}/wasm_exec.js${this.suffix}`,
        env: { HOME, CWC_ENDPOINT: this.endpoint, CWC_CWC_SECRET_KEY: key.secret, ...(size && { COLORTERM: "truecolor" }) },
      };
      worker.postMessage(run);
    });
    return { worker, done, stop };
  }

  /** Keeps what a command changed: another one may have changed the other files meanwhile. */
  private keep(before: Files, after: Files, { onWritten }: RunHandlers) {
    const changed = Object.entries(after).filter(([path, data]) => !sameBytes(before[path], data));
    const removed = Object.keys(before).filter((path) => !after[path]);
    this.files = Object.fromEntries([...Object.entries(this.files).filter(([path]) => !removed.includes(path)), ...changed]);
    const written = changed
      .filter(([path]) => !path.startsWith(CONFIG_DIR))
      .map(([path, data]) => ({ name: path.slice(path.lastIndexOf("/") + 1), data }));
    if (written.length > 0) onWritten(written);
  }

  /** Runs a command for the interface, which reads its output unless the command is on the screen. */
  private async runCommand(owner: Worker, id: number, onScreen: boolean, launch: (own: RunHandlers) => Program, handlers: RunHandlers) {
    const answer = (message: ToWorker) => owner.postMessage(message);
    const command = launch(onScreen ? handlers : { ...handlers, onOutput: (_, text) => answer({ type: "commandOutput", id, text }) });
    this.commands.set(id, command);
    if (onScreen) {
      this.onScreen = command;
      handlers.onCommand(true);
    } else {
      command.worker.postMessage({ type: "input", data: null } as ToWorker); // nobody can answer
    }
    let code = 1;
    try {
      code = await command.done;
    } catch (error: any) {
      const text = `${error?.message || error}\n`;
      onScreen ? handlers.onOutput(2, text) : answer({ type: "commandOutput", id, text });
    }
    command.worker.terminate();
    // the interface was stopped meanwhile
    if (!this.commands.delete(id)) return;
    if (onScreen) {
      this.onScreen = null;
      handlers.onCommand(false);
    }
    answer({ type: "commandExit", id, code });
  }

  /** A line typed while a command runs, or null for the end of the input. */
  input(line: string | null) {
    const message: ToWorker = { type: "input", data: line === null ? null : new TextEncoder().encode(`${line}\n`) };
    (this.onScreen || this.program)?.worker.postMessage(message);
  }

  /** A key, the mouse or a new size, for the command which has the whole screen. */
  press(press: Press, size: Size) {
    const message: ToWorker = { type: "press", press, size };
    this.program?.worker.postMessage(message);
  }

  interrupt() {
    if (this.onScreen) this.onScreen.stop();
    else this.stop?.(INTERRUPTED);
  }

  close() {
    this.closed = true;
    window.removeEventListener("pagehide", this.revokeKey);
    this.stop?.(INTERRUPTED);
    this.revokeKey();
  }
}

const sameBytes = (a: Uint8Array | undefined, b: Uint8Array) => !!a && a.length === b.length && a.every((byte, i) => byte === b[i]);
