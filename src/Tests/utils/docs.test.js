import { docsPage } from "../../utils/docs";

describe("docsPage", () => {
  it("adds /docs to a site root", () => {
    expect(docsPage("terms/", "https://www.cwcloud.tech")).toBe("https://www.cwcloud.tech/docs/terms/");
  });
  it("does not repeat /docs when DOC_URL already points to it", () => {
    expect(docsPage("terms/", "https://www.cwcloud.tech/docs")).toBe("https://www.cwcloud.tech/docs/terms/");
    expect(docsPage("/terms/", "https://www.cwcloud.tech/docs/")).toBe("https://www.cwcloud.tech/docs/terms/");
  });
});
