import { createMemoryFs, resolvePath } from "../../utils/memoryFs";

const bytes = (text: string) => Uint8Array.from(Array.from(text).map((c) => c.charCodeAt(0)));
const text = (data?: Uint8Array) => (data ? String.fromCharCode(...Array.from(data)) : undefined);

const create = (files = {}) => {
  const memory = createMemoryFs("/home/cwc", files, { write: () => undefined, read: (_, done) => done(bytes("typed")) });
  // every function of "fs" calls its callback before it returns here
  const call = (name: string, ...args: any[]) => {
    let result: any;
    (memory.fs as any)[name](...args, (error: any, value: any) => {
      result = error ? error.code : value;
    });
    return result;
  };
  return { call, files: memory.files, flags: memory.fs.constants };
};

describe("memoryFs", () => {
  it("resolves the paths", () => {
    expect(resolvePath("/home/cwc", "a/../b")).toBe("/home/cwc/b");
    expect(resolvePath("/home/cwc", "/x/./y/")).toBe("/x/y");
    expect(resolvePath("/", "../..")).toBe("/");
  });

  // what cwc does with its configuration
  it("creates, appends to, reads and truncates a file", () => {
    const { call, files, flags } = create();
    expect(call("open", ".cwc/config", flags.O_WRONLY | flags.O_CREAT, 0)).toBe("ENOENT");
    call("mkdir", "/home/cwc/.cwc", 0);
    const created = call("open", ".cwc/config", flags.O_RDWR | flags.O_CREAT | flags.O_TRUNC, 0);
    expect(call("write", created, bytes("region = a\n"), 0, 11, null)).toBe(11);
    call("close", created);
    expect(call("close", created)).toBe("EBADF");

    const appended = call("open", ".cwc/config", flags.O_WRONLY | flags.O_APPEND, 0);
    call("write", appended, bytes("x = y\n"), 0, 6, null);
    expect(text(files()["/home/cwc/.cwc/config"])).toBe("region = a\nx = y\n");
    expect(call("readdir", "/home/cwc/.cwc")).toEqual(["config"]);

    const read = call("open", ".cwc/config", 0, 0);
    const buffer = new Uint8Array(12);
    expect([call("read", read, buffer, 0, 12, null), call("read", read, buffer, 0, 12, null), call("read", read, buffer, 0, 12, null)]).toEqual([12, 5, 0]);

    call("open", ".cwc/config", flags.O_WRONLY | flags.O_TRUNC, 0);
    expect(files()["/home/cwc/.cwc/config"]).toHaveLength(0);
    call("unlink", ".cwc/config");
    expect(call("stat", ".cwc/config")).toBe("ENOENT");
  });

  it("keeps the files given, with their directories", () => {
    const { call } = create({ "/home/cwc/.cwc/config": bytes("a") });
    expect(call("stat", "/home/cwc/.cwc").isDirectory()).toBe(true);
    expect(call("stat", ".cwc/config")).toMatchObject({ size: 1 });
    expect(call("mkdir", ".cwc", 0)).toBe("EEXIST");
  });

  it("reads what is typed", () => {
    const buffer = new Uint8Array(10);
    expect(create().call("read", 0, buffer, 0, 10, null)).toBe(5);
    expect(text(buffer.subarray(0, 5))).toBe("typed");
  });
});
