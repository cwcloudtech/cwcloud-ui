export type CommandLineError = "quote" | "operator";

export interface ParsedCommandLine {
  words: string[];
  error?: CommandLineError;
}

// Splits a command line like a shell does: quotes and backslashes only. The operators of a
// shell (pipes, redirections, substitutions...) are refused rather than given as arguments.
export const parseCommandLine = (line: string): ParsedCommandLine => {
  const words: string[] = [];
  let word: string | null = null;
  let quote = "";

  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quote) {
      if (c === quote) quote = "";
      else if (c === "\\" && quote === '"' && /["\\$`]/.test(line[i + 1] || "")) word += line[++i];
      else word += c;
    } else if (c === "'" || c === '"') {
      quote = c;
      word = word ?? "";
    } else if (c === "\\" && i + 1 < line.length) {
      word = (word ?? "") + line[++i];
    } else if (/\s/.test(c)) {
      if (word !== null) words.push(word);
      word = null;
    } else if (/[|&;<>`]/.test(c) || (c === "$" && line[i + 1] === "(")) {
      return { words: [], error: "operator" };
    } else {
      word = (word ?? "") + c;
    }
  }

  if (quote) return { words: [], error: "quote" };
  if (word !== null) words.push(word);
  return { words };
};
