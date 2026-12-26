// Helpers for duplicating an environment purely on the front end: the export
// endpoint returns the environment as a base64 JSON file, which is re-imported
// with a new name and path (the import endpoint rejects an already used path).

export const COPY_SUFFIX = "-copy";

// Decodes the export blob (base64 of UTF-8 JSON) without mangling accents.
export const decodeExportBlob = (blob: string) => {
    const binary = atob(String(blob));
    const percentEncoded = Array.from(binary, (c) => `%${c.charCodeAt(0).toString(16).padStart(2, "0")}`).join("");
    return JSON.parse(decodeURIComponent(percentEncoded));
};

export const buildDuplicatedEnvironment = (exported: any, name: string, path: string) => {
    const { id, created_at, instances, ...rest } = exported || {};
    return { ...rest, name: name.trim(), path: path.trim(), created_at: new Date().toISOString() };
};

// Returns the counterpart key of the first validation error, or null.
export const validateDuplicate = (name: string, path: string, environments: { name: string; path: string; }[]) => {
    const sameValue = (a: string, b: string) => (a || "").trim().toLowerCase() === (b || "").trim().toLowerCase();
    if (!name || !name.trim()) return "nameRequired";
    if (!path || !path.trim()) return "pathRequired";
    if ((environments || []).some((e) => sameValue(e.name, name))) return "nameTaken";
    if ((environments || []).some((e) => sameValue(e.path, path))) return "pathTaken";
    return null;
};

export const toImportFormData = (environment: { name: string; path: string; }) => {
    const fd = new FormData();
    const file = new Blob([JSON.stringify(environment, null, 4)], { type: "application/json" });
    fd.append("env", file, `environment-${environment.name}.json`);
    return fd;
};
