// The API stores some lists as the text of a JSON list, or as nothing at all in the
// oldest rows.
const jsonList = (value: any) => {
    let list = value;
    if (typeof value === "string") {
        try {
            list = JSON.parse(value);
        } catch {
            return [];
        }
    }
    return Array.isArray(list) ? list : [];
};

export default jsonList;
