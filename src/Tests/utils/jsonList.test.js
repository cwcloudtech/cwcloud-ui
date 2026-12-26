import jsonList from "../../utils/jsonList";

test("a list is read from its text, or as it is", () => {
    expect(jsonList('["a", "b"]')).toEqual(["a", "b"]);
    expect(jsonList(["a"])).toEqual(["a"]);
});

test("the environments without any list have an empty one", () => {
    [null, undefined, "", "null", "{}", "not json"].forEach((value) => expect(jsonList(value)).toEqual([]));
});
