import { Files, createMemoryFs, resolvePath } from "../../utils/memoryFs";
import type { Size } from "../../utils/terminalGrid";

// Runs one command of cwc, away from the page: a long one doesn't freeze the console, and
// ending the worker stops it.

export interface RunMessage {
  type: "run";
  module: WebAssembly.Module;
  runtimeUrl: string;
  args: string[];
  env: Record<string, string>;
  cwd: string;
  files: Files;
  /** The command may take the whole screen. */
  size?: Size;
}

/** What the user does on the whole screen: tui/browser.go of cwc reads it. */
export type Press =
  | [kind: "key", name: string, ctrl: boolean, alt: boolean, shift: boolean]
  | [kind: "text", text: string]
  | [kind: "click", x: number, y: number]
  | [kind: "wheel", by: number]
  | [kind: "resize"];

export type ToWorker =
  | RunMessage
  | { type: "input"; data: Uint8Array | null }
  | { type: "press"; press: Press; size: Size }
  // about a command that the program asked to run
  | { type: "commandOutput"; id: number; text: string }
  | { type: "commandExit"; id: number; code: number };

export type FromWorker =
  | { type: "output"; fd: number; data: Uint8Array }
  | { type: "exit"; code: number; files: Files }
  | { type: "failure"; message: string }
  | { type: "command"; id: number; args: string[]; onScreen: boolean }
  | { type: "stopCommand"; id: number };

const scope = globalThis as any;
const send = (message: FromWorker) => scope.postMessage(message);

const typed: Uint8Array[] = [];
let ended = false;
let waiting: (() => void) | null = null;

const readInput = (max: number, done: (data: Uint8Array) => void) => {
  if (typed.length === 0 && !ended) {
    waiting = () => readInput(max, done);
    return;
  }
  const data = typed.shift() || new Uint8Array(0);
  if (data.length > max) typed.unshift(data.subarray(max));
  done(data.subarray(0, max));
};

const commands = new Map<number, { write: ((text: string) => void) | null; end: (code: number) => void }>();

// The object "terminal" that tui/browser.go of cwc asks. It runs the other commands of cwc in workers of their own:
// without "write", they are on the screen, in place of the program.
const terminalOf = (size: Size) => ({
  ...size,
  edit: () => Promise.reject(new Error("there's no editor in the web cli")),
  run: (args: string[], write: ((text: string) => void) | null) => {
    const id = commands.size + 1;
    const done = new Promise<number>((end) => {
      commands.set(id, { write, end });
    });
    send({ type: "command", id, args: Array.from(args), onScreen: !write });
    return { done, stop: () => send({ type: "stopCommand", id }) };
  },
});

const run = async ({ module, runtimeUrl, args, env, cwd, files, size }: RunMessage) => {
  if (size) scope.terminal = terminalOf(size);
  const memory = createMemoryFs(cwd, files, { write: (fd, data) => send({ type: "output", fd, data }), read: readInput });
  scope.fs = memory.fs;
  scope.path = { resolve: (path: string) => resolvePath(cwd, path) };
  scope.process = {
    pid: 1, ppid: 0, getuid: () => 0, getgid: () => 0, geteuid: () => 0, getegid: () => 0, getgroups: () => [0], umask: () => 0o022,
    cwd: () => cwd,
    chdir: () => {
      throw Object.assign(new Error("ENOSYS"), { code: "ENOSYS" });
    },
  };
  scope.importScripts(runtimeUrl);

  const go = new scope.Go();
  let code = 0;
  go.argv = args;
  go.env = env;
  go.exit = (status: number) => {
    code = status;
  };
  await go.run(await WebAssembly.instantiate(module, go.importObject));
  send({ type: "exit", code, files: memory.files() });
};

scope.onmessage = ({ data: message }: MessageEvent<ToWorker>) => {
  if (message.type === "run") {
    run(message).catch((error) => send({ type: "failure", message: String(error?.message || error) }));
    return;
  }
  if (message.type === "press") {
    if (scope.terminal) Object.assign(scope.terminal, message.size).input?.(...message.press);
    return;
  }
  if (message.type === "commandOutput") {
    commands.get(message.id)?.write?.(message.text);
    return;
  }
  if (message.type === "commandExit") {
    commands.get(message.id)?.end(message.code);
    return;
  }
  if (message.data) typed.push(message.data);
  else ended = true;
  const resume = waiting;
  waiting = null;
  resume?.();
};
