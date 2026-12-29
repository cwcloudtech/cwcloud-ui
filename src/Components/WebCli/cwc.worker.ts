import { Files, createMemoryFs, resolvePath } from "../../utils/memoryFs";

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
}

export type ToWorker = RunMessage | { type: "input"; data: Uint8Array | null };

export type FromWorker =
  | { type: "output"; fd: number; data: Uint8Array }
  | { type: "exit"; code: number; files: Files }
  | { type: "failure"; message: string };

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

const run = async ({ module, runtimeUrl, args, env, cwd, files }: RunMessage) => {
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
  if (message.data) typed.push(message.data);
  else ended = true;
  const resume = waiting;
  waiting = null;
  resume?.();
};
