import { parseCommandLine } from "../../utils/commandLine";

describe("parseCommandLine", () => {
  it.each([
    ["  cwc  instance ls ", ["cwc", "instance", "ls"]],
    [`cwc email send -s "it's \\"me\\"" -c 'a $b | c'`, ["cwc", "email", "send", "-s", `it's "me"`, "-c", "a $b | c"]],
    [`cwc -p '' a\\ b --x="1 2"`, ["cwc", "-p", "", "a b", "--x=1 2"]],
    ["", []],
  ])("splits %s", (line, words) => expect(parseCommandLine(line)).toEqual({ words }));

  it.each(["cwc ls | grep a", "cwc ls > f", "cwc a && cwc b", "cwc $(id)", "cwc `id`"])("refuses %s", (line) =>
    expect(parseCommandLine(line)).toEqual({ words: [], error: "operator" }));

  it("refuses an open quote", () => expect(parseCommandLine(`cwc "a`).error).toBe("quote"));
});
