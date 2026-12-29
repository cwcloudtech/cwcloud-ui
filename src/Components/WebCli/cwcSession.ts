import axios from "../../utils/axios";
import type { Files } from "../../utils/memoryFs";
import type { FromWorker, ToWorker } from "./cwc.worker";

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

export interface RunHandlers {
  onOutput: (fd: number, text: string) => void;
}

export interface RunResult {
  code: number;
  /** What the command wrote, besides its configuration. */
  written: { name: string; data: Uint8Array }[];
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
  private worker: Worker | null = null;
  private stop: ((result: RunResult) => void) | null = null;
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

  async run(args: string[], { onOutput }: RunHandlers): Promise<RunResult> {
    const interrupted = new Promise<RunResult>((resolve) => {
      this.stop = resolve;
    });
    try {
      return await Promise.race([this.start(args, onOutput), interrupted]);
    } finally {
      this.worker?.terminate();
      this.worker = null;
      this.stop = null;
    }
  }

  private async start(args: string[], onOutput: RunHandlers["onOutput"]): Promise<RunResult> {
    const stop = this.stop;
    const [module, key] = await Promise.all([this.load(), this.getKey()]);
    // interrupted or closed meanwhile
    if (this.closed || this.stop !== stop) return { code: INTERRUPTED, written: [] };

    const worker = new Worker(new URL("./cwc.worker.ts", import.meta.url));
    this.worker = worker;
    const decoders: Record<number, TextDecoder> = {};
    const before = this.files;

    return new Promise((resolve, reject) => {
      worker.onerror = (event) => reject(new Error(event.message || "worker"));
      worker.onmessage = ({ data: message }: MessageEvent<FromWorker>) => {
        if (message.type === "output") {
          const decoder = (decoders[message.fd] = decoders[message.fd] || new TextDecoder());
          onOutput(message.fd, decoder.decode(message.data, { stream: true }));
        } else if (message.type === "failure") {
          reject(new Error(message.message));
        } else {
          this.files = message.files;
          const written = Object.entries(message.files)
            .filter(([path, data]) => !path.startsWith(CONFIG_DIR) && !sameBytes(before[path], data))
            .map(([path, data]) => ({ name: path.slice(path.lastIndexOf("/") + 1), data }));
          resolve({ code: message.code, written });
        }
      };
      const run: ToWorker = {
        type: "run", module, args, cwd: HOME, files: before, runtimeUrl: `${window.location.origin}${ASSETS}/wasm_exec.js${this.suffix}`,
        env: { HOME, CWC_ENDPOINT: this.endpoint, CWC_CWC_SECRET_KEY: key.secret },
      };
      worker.postMessage(run);
    });
  }

  /** A line typed while a command runs, or null for the end of the input. */
  input(line: string | null) {
    const message: ToWorker = { type: "input", data: line === null ? null : new TextEncoder().encode(`${line}\n`) };
    this.worker?.postMessage(message);
  }

  interrupt() {
    this.stop?.({ code: INTERRUPTED, written: [] });
  }

  close() {
    this.closed = true;
    window.removeEventListener("pagehide", this.revokeKey);
    this.interrupt();
    this.revokeKey();
  }
}

const sameBytes = (a: Uint8Array | undefined, b: Uint8Array) => !!a && a.length === b.length && a.every((byte, i) => byte === b[i]);
