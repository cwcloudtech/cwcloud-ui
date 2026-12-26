import { buildDuplicatedEnvironment, decodeExportBlob, toImportFormData, validateDuplicate } from "../../utils/environmentDuplicate";

const toBase64 = (text: string) => Buffer.from(text, "utf-8").toString("base64");

describe("environment duplicate", () => {
  it("decodes a UTF-8 export blob without mangling accents", () => {
    const env = { id: 4, name: "Café", description: "Environnement privé ✓" };
    expect(decodeExportBlob(toBase64(JSON.stringify(env)))).toEqual(env);
  });

  it("renames, drops the id and keeps the other characteristics", () => {
    const exported = { id: 4, name: "wp", path: "wp", type: "vm", roles: "a;b", args: [{ key: "k" }], created_at: "2020-01-01", instances: [] };
    const dup = buildDuplicatedEnvironment(exported, " wp-copy ", "wp-copy");
    expect(dup.id).toBeUndefined();
    expect(dup.instances).toBeUndefined();
    expect(dup).toMatchObject({ name: "wp-copy", path: "wp-copy", type: "vm", roles: "a;b", args: [{ key: "k" }] });
    expect(dup.created_at).not.toEqual("2020-01-01");
  });

  it("validates name and path", () => {
    const envs = [{ name: "wp", path: "wordpress" }];
    expect(validateDuplicate(" ", "p", envs)).toBe("nameRequired");
    expect(validateDuplicate("x", "", envs)).toBe("pathRequired");
    expect(validateDuplicate("WP ", "p", envs)).toBe("nameTaken");
    expect(validateDuplicate("x", "wordpress", envs)).toBe("pathTaken");
    expect(validateDuplicate("wp-copy", "wordpress-copy", envs)).toBeNull();
  });

  it("builds the import form with an env file", () => {
    const fd = toImportFormData({ name: "wp-copy", path: "wp-copy" });
    expect(fd.get("env")).toBeTruthy();
  });
});
