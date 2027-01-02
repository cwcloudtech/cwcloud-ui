import { canExplore, explorerApi, explorerLink, formatSize, parentFolders, shortDigest } from "../../utils/explorer";

describe("explorer", () => {
  it("needs the endpoint and both keys", () => {
    const resource = { endpoint: "https://b.s3.fr-par.scw.cloud", access_key: "a", secret_key: "s" };
    expect(canExplore(resource)).toBe(true);
    for (const key of Object.keys(resource)) {
      expect(canExplore({ ...resource, [key]: null })).toBe(false);
      expect(canExplore({ ...resource, [key]: "" })).toBe(false);
    }
    expect(canExplore(undefined)).toBe(false);
  });

  it("uses the routes of the administrators only for them", () => {
    expect(explorerApi("bucket", 3, false, "scaleway", "fr-par")).toBe("/bucket/scaleway/fr-par/3");
    expect(explorerApi("registry", 3, true, "scaleway", "fr-par")).toBe("/admin/registry/3");
    expect(explorerLink("bucket", 3, false)).toBe("/bucket/3/explore");
    expect(explorerLink("registry", 3, true)).toBe("/admin/registry/3/explore");
  });

  it("gives the folders which lead to a path", () => {
    expect(parentFolders("")).toEqual([]);
    expect(parentFolders("a b/c/")).toEqual([{ name: "a b", path: "a b/" }, { name: "c", path: "a b/c/" }]);
    expect(parentFolders("a//")).toEqual([{ name: "a", path: "a/" }, { name: "", path: "a//" }]);
  });

  it("writes the sizes and the digests", () => {
    expect([null, 0, 1023, 1536, 5 * 1024 ** 3].map(formatSize)).toEqual(["", "0 B", "1023 B", "1.5 KB", "5.0 GB"]);
    expect(shortDigest("sha256:" + "a".repeat(64))).toBe("sha256:aaaaaaaaaaaa");
  });
});
