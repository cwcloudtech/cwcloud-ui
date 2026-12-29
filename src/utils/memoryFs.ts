// The files of the web cli: they only live in memory, as long as the terminal is open. It's the
// part of the "fs" module of Node.js which the runtime of Go calls (syscall/fs_js.go).

/** The content of the files by absolute path. */
export type Files = Record<string, Uint8Array>;

type Callback = (error: Error | null, value?: any) => void;

export interface Stdio {
  write: (fd: number, data: Uint8Array) => void;
  /** Gives what was typed, an empty array at the end of the input. */
  read: (max: number, done: (data: Uint8Array) => void) => void;
}

const O_WRONLY = 1, O_RDWR = 2, O_CREAT = 64, O_EXCL = 128, O_TRUNC = 512, O_APPEND = 1024, O_DIRECTORY = 65536;
const DIR = 0o040755, FILE = 0o100644, TTY = 0o020620;

const failure = (code: string) => Object.assign(new Error(code), { code });

export const resolvePath = (cwd: string, path: string) => {
  const parts: string[] = [];
  for (const part of (path.startsWith("/") ? path : `${cwd}/${path}`).split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  return `/${parts.join("/")}`;
};

const parentOf = (path: string) => path.slice(0, path.lastIndexOf("/")) || "/";

export const createMemoryFs = (cwd: string, initial: Files, stdio: Stdio) => {
  const files = new Map<string, Uint8Array>(Object.entries(initial));
  const dirs = new Set<string>(["/"]);
  const opened = new Map<number, { path: string; append: boolean; position: number }>();
  let nextFd = 3;

  const addDir = (path: string) => {
    for (let dir = path; dir !== "/"; dir = parentOf(dir)) dirs.add(dir);
  };
  addDir(cwd);
  addDir("/tmp");
  Array.from(files.keys()).forEach((path) => addDir(parentOf(path)));

  const stats = (mode: number, size = 0) => ({
    dev: 0, ino: 0, mode, nlink: 1, uid: 0, gid: 0, rdev: 0, size, blksize: 4096, blocks: Math.ceil(size / 512),
    atimeMs: 0, mtimeMs: 0, ctimeMs: 0, isDirectory: () => mode === DIR,
  });

  const stat = (name: string) => {
    const path = resolvePath(cwd, name);
    if (dirs.has(path)) return stats(DIR);
    const data = files.get(path);
    if (!data) throw failure("ENOENT");
    return stats(FILE, data.length);
  };

  const children = (path: string) => {
    const prefix = path === "/" ? "/" : `${path}/`;
    return [...Array.from(dirs), ...Array.from(files.keys())]
      .filter((name) => name !== "/" && name.startsWith(prefix) && !name.slice(prefix.length).includes("/"))
      .map((name) => name.slice(prefix.length));
  };

  const open = (name: string, flags: number) => {
    const path = resolvePath(cwd, name);
    if (dirs.has(path)) {
      if (flags & (O_WRONLY | O_RDWR)) throw failure("EISDIR");
    } else if (flags & O_DIRECTORY) {
      throw failure(files.has(path) ? "ENOTDIR" : "ENOENT");
    } else if (!files.has(path)) {
      if (!(flags & O_CREAT) || !dirs.has(parentOf(path))) throw failure("ENOENT");
      files.set(path, new Uint8Array(0));
    } else if (flags & O_CREAT && flags & O_EXCL) {
      throw failure("EEXIST");
    } else if (flags & O_TRUNC) {
      files.set(path, new Uint8Array(0));
    }
    opened.set(nextFd, { path, append: !!(flags & O_APPEND), position: 0 });
    return nextFd++;
  };

  const descriptor = (fd: number) => {
    const file = opened.get(fd);
    if (!file) throw failure("EBADF");
    return file;
  };

  const resize = (path: string, length: number) => {
    const data = files.get(path);
    if (!data) throw failure("ENOENT");
    const resized = new Uint8Array(length);
    resized.set(data.subarray(0, length));
    files.set(path, resized);
  };

  const write = (fd: number, data: Uint8Array, position: number | null) => {
    if (fd === 1 || fd === 2) {
      stdio.write(fd, data.slice());
      return data.length;
    }
    const file = descriptor(fd);
    const content = files.get(file.path);
    if (!content) throw failure("EBADF");
    const start = file.append ? content.length : position ?? file.position;
    if (start + data.length > content.length) resize(file.path, start + data.length);
    files.get(file.path)!.set(data, start);
    if (position === null) file.position = start + data.length;
    return data.length;
  };

  const read = (fd: number, buffer: Uint8Array, position: number | null) => {
    const file = descriptor(fd);
    const content = files.get(file.path);
    if (!content) throw failure("EISDIR");
    const start = position ?? file.position;
    const data = content.subarray(start, start + buffer.length);
    buffer.set(data);
    if (position === null) file.position = start + data.length;
    return data.length;
  };

  const rename = (from: string, to: string) => {
    const source = resolvePath(cwd, from), target = resolvePath(cwd, to);
    const data = files.get(source);
    if (!data) throw failure(dirs.has(source) ? "ENOSYS" : "ENOENT");
    if (!dirs.has(parentOf(target))) throw failure("ENOENT");
    files.delete(source);
    files.set(target, data);
  };

  const remove = (name: string) => {
    const path = resolvePath(cwd, name);
    if (!files.delete(path)) throw failure(dirs.has(path) ? "EISDIR" : "ENOENT");
  };

  const removeDir = (name: string) => {
    const path = resolvePath(cwd, name);
    if (!dirs.has(path)) throw failure(files.has(path) ? "ENOTDIR" : "ENOENT");
    if (children(path).length > 0) throw failure("ENOTEMPTY");
    dirs.delete(path);
  };

  const makeDir = (name: string) => {
    const path = resolvePath(cwd, name);
    if (dirs.has(path) || files.has(path)) throw failure("EEXIST");
    if (!dirs.has(parentOf(path))) throw failure("ENOENT");
    dirs.add(path);
  };

  // The last argument of the functions of "fs" is the callback.
  const async = (run: (...args: any[]) => any) => (...args: any[]) => {
    const done: Callback = args.pop();
    let value: any;
    try {
      value = run(...args);
    } catch (error: any) {
      done(error);
      return;
    }
    done(null, value);
  };
  const ignored = async(() => undefined);
  const missing = async(() => {
    throw failure("ENOSYS");
  });

  const fs = {
    constants: { O_WRONLY, O_RDWR, O_CREAT, O_TRUNC, O_APPEND, O_EXCL, O_DIRECTORY },
    writeSync: (fd: number, data: Uint8Array) => write(fd, data, null),
    write: async((fd, buffer, offset, length, position) => write(fd, buffer.subarray(offset, offset + length), position)),
    read: (fd: number, buffer: Uint8Array, offset: number, length: number, position: number | null, done: Callback) => {
      const target = buffer.subarray(offset, offset + length);
      if (fd !== 0) return async(() => read(fd, target, position))(done);
      stdio.read(length, (data) => {
        target.set(data);
        done(null, data.length);
      });
    },
    open: async(open),
    close: async((fd) => {
      descriptor(fd);
      opened.delete(fd);
    }),
    stat: async(stat),
    lstat: async(stat),
    fstat: async((fd) => (fd <= 2 ? stats(TTY) : stat(descriptor(fd).path))),
    readdir: async((name) => children(resolvePath(cwd, name))),
    mkdir: async(makeDir),
    rmdir: async(removeDir),
    unlink: async(remove),
    rename: async(rename),
    truncate: async((name, length) => resize(resolvePath(cwd, name), length)),
    ftruncate: async((fd, length) => resize(descriptor(fd).path, length)),
    fsync: ignored, chmod: ignored, fchmod: ignored, utimes: ignored,
    chown: missing, fchown: missing, lchown: missing, link: missing, symlink: missing, readlink: missing,
  };

  return { fs, files: (): Files => Object.fromEntries(files) };
};
