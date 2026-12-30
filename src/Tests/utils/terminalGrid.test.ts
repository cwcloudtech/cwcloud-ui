import { TerminalGrid, partsOf } from "../../utils/terminalGrid";

const create = (columns: number, rows: number, ...chunks: string[]) => {
  const grid = new TerminalGrid({ columns, rows });
  chunks.forEach((chunk) => grid.push(chunk));
  return grid;
};
const lines = (grid: TerminalGrid) => grid.rows.map((row) => row.cells.map(({ text }) => text).join(""));

describe("terminalGrid", () => {
  it("writes anywhere, and stops at the edges", () => {
    expect(lines(create(6, 3, "\u001b[2;3Hab\u001b[1;1Htoo long\u001b[9;9Hx"))).toEqual(["too lo", "  ab  ", "     x"]);
    expect(lines(create(4, 3, "ab\r\nc\u001b[A\u001b[Dd\u001b[2Be"))).toEqual(["db  ", "c   ", " e  "]);
  });

  it("erases", () => {
    const full = "\u001b[1;1Haaaa\u001b[2;1Hbbbb\u001b[3;1Hcccc\u001b[2;2H";
    expect(lines(create(4, 3, full, "\u001b[K"))).toEqual(["aaaa", "b   ", "cccc"]);
    expect(lines(create(4, 3, full, "\u001b[1K"))).toEqual(["aaaa", "  bb", "cccc"]);
    expect(lines(create(4, 3, full, "\u001b[J"))).toEqual(["aaaa", "b   ", "    "]);
    expect(lines(create(4, 3, full, "\u001b[1J"))).toEqual(["    ", "  bb", "cccc"]);
    expect(lines(create(4, 3, full, "\u001b[2J"))).toEqual(["    ", "    ", "    "]);
  });

  it("reads the sequences which are cut between two chunks, and ignores the others", () => {
    const grid = create(6, 1, "\u001b[?25l\u001b]0;title\u0007a\u001b[3", "1mb\u001b[", "0mc");
    expect(partsOf(grid.rows[0])).toEqual([
      { text: "a", style: {} }, { text: "b", style: { color: 1 } }, { text: "c", style: {} }, { text: "   ", style: {} },
    ]);
  });

  it("reads the colors", () => {
    const styleAfter = (codes: string) => create(1, 1, `\u001b[${codes}mx`).rows[0].cells[0].style;
    expect(styleAfter("1;30;46")).toEqual({ bold: true, color: 0, background: 6 });
    expect(styleAfter("97;100")).toEqual({ color: 15, background: 8 });
    expect(styleAfter("38;5;208;48;5;240")).toEqual({ color: "rgb(255,135,0)", background: "rgb(88,88,88)" });
    expect(styleAfter("38;2;1;2;3;4")).toEqual({ color: "rgb(1,2,3)", underline: true });
    expect(styleAfter("1;31;7;22;39;27")).toEqual({});
    expect(styleAfter("31;")).toEqual({});
  });

  it("gives two places to the wide signs, and their width to the ones of other fonts", () => {
    const grid = create(9, 1, "é日🎉──a");
    expect(partsOf(grid.rows[0]).map(({ text, width }) => [text, width])).toEqual([
      ["é", undefined], ["日", 2], ["🎉", 2], ["──", 2], ["a ", undefined],
    ]);
  });

  it("keeps what is there when the size changes", () => {
    const grid = create(4, 2, "abcd\r\nefgh");
    grid.resize({ columns: 2, rows: 3 });
    expect(lines(grid)).toEqual(["ab", "ef", "  "]);
  });
});
