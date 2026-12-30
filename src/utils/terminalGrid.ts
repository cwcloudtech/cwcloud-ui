// The whole screen of a program of the web cli: it writes anywhere on it, with the sequences of a terminal.

export interface Size {
  columns: number;
  rows: number;
}

export interface Style {
  bold?: boolean;
  dim?: boolean;
  italic?: boolean;
  underline?: boolean;
  reverse?: boolean;
  /** One of the 16 colors of a terminal, or any other one in CSS. */
  color?: number | string;
  background?: number | string;
}

/** What is at a place. text is empty on the second half of a wide sign. */
interface Cell {
  text: string;
  style: Style;
}

export interface Row {
  cells: Cell[];
  version: number;
}

export interface Part {
  text: string;
  style: Style;
  /** How many places it takes, when the font may not agree. */
  width?: number;
}

const PLAIN: Style = {};
const EMPTY: Cell = { text: " ", style: PLAIN };
// A CSI, an OSC, any other sequence, or some text.
// eslint-disable-next-line no-control-regex
const PIECE = /\u001b\[([0-9;?<>=]*)([@-~])|\u001b\][^\u0007\u001b]*(?:\u0007|\u001b\\)|\u001b[^[\]]|[^\u001b]+/y;
const WIDE = /^(?:\p{Emoji_Presentation}|.\ufe0f|[\u1100-\u115f\u2e80-\u303e\u3041-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff00-\uff60\uffe0-\uffe6\u{20000}-\u{3fffd}])/u;
const SWITCHES: Record<number, Partial<Style>> = {
  1: { bold: true }, 2: { dim: true }, 3: { italic: true }, 4: { underline: true }, 7: { reverse: true },
  22: { bold: undefined, dim: undefined }, 23: { italic: undefined }, 24: { underline: undefined }, 27: { reverse: undefined },
  39: { color: undefined }, 49: { background: undefined },
};

/** The signs as they are seen: an emoji may have several characters. */
const signsOf = (text: string): string[] =>
  "Segmenter" in Intl
    ? Array.from(new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text), ({ segment }) => segment)
    : Array.from(text);

const indexed = (n: number): number | string => {
  if (n < 16) return n;
  if (n >= 232) return `rgb(${Array(3).fill(8 + (n - 232) * 10).join(",")})`;
  const level = (x: number) => (x ? 55 + x * 40 : 0);
  return `rgb(${[Math.floor((n - 16) / 36), Math.floor((n - 16) / 6) % 6, (n - 16) % 6].map(level).join(",")})`;
};

/** A style after the codes of a sequence. */
const restyle = (from: Style, codes: number[]): Style => {
  let style: Style = { ...from };
  for (let i = 0; i < codes.length; i++) {
    const code = codes[i];
    if (code === 0) style = {};
    else if (code === 38 || code === 48) {
      const name = code === 38 ? "color" : "background";
      if (codes[i + 1] === 5) {
        style[name] = indexed(codes[i + 2]);
        i += 2;
      } else if (codes[i + 1] === 2) {
        style[name] = `rgb(${codes.slice(i + 2, i + 5).join(",")})`;
        i += 4;
      }
    } else if (code >= 30 && code <= 37) style.color = code - 30;
    else if (code >= 90 && code <= 97) style.color = code - 82;
    else if (code >= 40 && code <= 47) style.background = code - 40;
    else if (code >= 100 && code <= 107) style.background = code - 92;
    else Object.assign(style, SWITCHES[code]);
  }
  return style;
};

export class TerminalGrid {
  rows: Row[] = [];
  private size: Size;
  private x = 0;
  private y = 0;
  private style = PLAIN;
  private rest = "";

  constructor(size: Size) {
    this.size = size;
    this.resize(size);
  }

  /** The program draws it again. */
  resize(size: Size) {
    const before = this.rows;
    this.size = size;
    this.rows = Array.from({ length: size.rows }, (_, y) => ({
      version: (before[y]?.version ?? 0) + 1,
      cells: Array.from({ length: size.columns }, (__, x) => before[y]?.cells[x] ?? EMPTY),
    }));
  }

  private erase(y: number, from: number, to: number) {
    const row = this.rows[y];
    if (!row) return;
    row.cells.fill(this.style.background !== undefined ? { text: " ", style: this.style } : EMPTY, from, to);
    row.version++;
  }

  private moveTo(x: number, y: number) {
    this.x = Math.max(0, Math.min(x, this.size.columns - 1));
    this.y = Math.max(0, Math.min(y, this.size.rows - 1));
  }

  private sequence(codes: string, kind: string) {
    const numbers = codes.split(";").map(Number);
    const [first, second] = numbers;
    const by = first || 1;
    const { columns, rows } = this.size;
    if (kind === "m") this.style = restyle(this.style, numbers);
    else if (kind === "H" || kind === "f") this.moveTo((second || 1) - 1, by - 1);
    else if (kind === "G") this.moveTo(by - 1, this.y);
    else if (kind === "A") this.moveTo(this.x, this.y - by);
    else if (kind === "B") this.moveTo(this.x, this.y + by);
    else if (kind === "C") this.moveTo(this.x + by, this.y);
    else if (kind === "D") this.moveTo(this.x - by, this.y);
    else if (kind === "K") this.erase(this.y, first ? 0 : this.x, first === 1 ? this.x + 1 : columns);
    else if (kind === "J" && first < 3) {
      if (first !== 2) this.erase(this.y, first ? 0 : this.x, first ? this.x + 1 : columns);
      for (let y = first ? 0 : this.y + 1; y < (first === 1 ? this.y : rows); y++) this.erase(y, 0, columns);
    }
  }

  private put(text: string) {
    signsOf(text).forEach((sign) => {
      if (sign === "\r" || sign === "\r\n") this.x = 0;
      if (sign === "\n" || sign === "\r\n") this.y = Math.min(this.y + 1, this.size.rows - 1);
      if (sign < " " || this.x >= this.size.columns) return;
      const row = this.rows[this.y];
      row.cells[this.x++] = { text: sign, style: this.style };
      if (WIDE.test(sign) && this.x < this.size.columns) row.cells[this.x++] = { text: "", style: this.style };
      row.version++;
    });
  }

  push(chunk: string) {
    const text = this.rest + chunk;
    this.rest = "";
    let at = 0;
    while (at < text.length) {
      PIECE.lastIndex = at;
      const piece = PIECE.exec(text);
      if (!piece) {
        this.rest = text.slice(at); // cut in the middle: the end comes with the next chunk
        return;
      }
      if (piece[2]) this.sequence(piece[1], piece[2]);
      else if (piece[0][0] !== "\u001b") this.put(piece[0]);
      at = PIECE.lastIndex;
    }
  }
}

/** A row, with the places of the same style together. The signs which other fonts may have keep their width. */
export const partsOf = (row: Row): Part[] => {
  const parts: Part[] = [];
  let odd = false;
  let wide = false; // the last part is one wide sign
  row.cells.forEach(({ text, style }, i) => {
    const last = parts[parts.length - 1];
    if (!text) {
      if (last?.width) last.width++;
      wide = true;
      return;
    }
    const strange = text > "\u024f";
    const alone = strange && row.cells[i + 1]?.text === "";
    if (last && last.style === style && odd === strange && !alone && !wide) {
      last.text += text;
      if (last.width) last.width++;
    } else parts.push({ text, style, ...(strange && { width: 1 }) });
    odd = strange;
    wide = false;
  });
  return parts;
};
