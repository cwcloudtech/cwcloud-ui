// A page of the documentation site. DOC_URL may be the site root
// (https://www.cwcloud.tech) or already its /docs section
// (https://www.cwcloud.tech/docs): /docs is only added when missing, so links
// never end up in /docs/docs/....
export const docsPage = (path: string, base = process.env.REACT_APP_DOCURL) => {
  const root = String(base || "").trim().replace(/\/+$/, "");
  const page = String(path || "").replace(/^\/+/, "");
  const docs = /\/docs$/.test(root) ? root : `${root}/docs`;
  return page ? `${docs}/${page}` : docs;
};

export const termsUrl = () => docsPage("terms/");
