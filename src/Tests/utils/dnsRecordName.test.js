import { dnsRecordData, dnsRecordName } from "../../utils/dnsRecordName";

test.each([
  ["www", "example.com", "www.example.com"],
  ["www.example.com", "example.com", "www.example.com"],
  ["example.com", "example.com", "example.com"],
  ["", "example.com", "example.com"],
  ["@", "example.com", "example.com"],
  ["www.example.com", "my-zone", "www.example.com"],
  ["notexample.com", "example.com", "notexample.com.example.com"],
])("the full name of %s in %s", (record, zone, expected) => {
  expect(dnsRecordName({ record, zone })).toBe(expected);
});

test("the values of a record are always a text", () => {
  expect(dnsRecordData(["1.1.1.1", "2.2.2.2"])).toBe("1.1.1.1 | 2.2.2.2");
  expect(dnsRecordData("a,b")).toBe("a | b");
  expect(dnsRecordData(null)).toBe("");
});
