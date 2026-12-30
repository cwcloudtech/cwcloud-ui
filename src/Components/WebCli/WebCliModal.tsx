import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Dialog, useMediaQuery } from "@mui/material";
import { FiSlash, FiSquare, FiTerminal, FiX } from "react-icons/fi";
import GlobalContext from "../../Context/GlobalContext";
import { parseCommandLine } from "../../utils/commandLine";
import { saveAs } from "../../utils/fileApiDownloader";
import { TerminalGrid } from "../../utils/terminalGrid";
import FullScreen, { ROW_HEIGHT } from "./FullScreen";
import type { Press } from "./cwc.worker";
import { CwcMissingError, CwcSession, INTERRUPTED } from "./cwcSession";
import classes from "./WebCli.module.css";

const PROMPT = "$ ";
// The beginning of a very long output is dropped.
const MAX_LENGTH = 300000;
// A program takes the whole screen, then gives it back.
// eslint-disable-next-line no-control-regex
const WHOLE_SCREEN = /(\u001b\[\?1049[hl])/;
// eslint-disable-next-line no-control-regex
const SEQUENCES = /\u001b\[[0-9;?<>=]*[@-~]/g;
const KEYS = /^(Escape|Enter|Tab|Backspace|Delete|Insert|Arrow\w+|Home|End|Page\w+|F\d+)$/;

type Kind = "stdout" | "stderr" | "command" | "info" | "failure";

interface Chunk {
  id: number;
  kind: Kind;
  text: string;
}

const KIND_CLASSES: Record<Kind, string> = {
  stdout: "", stderr: classes.stderr, command: classes.command, info: classes.info, failure: classes.failure,
};

const append = (chunks: Chunk[], kind: Kind, text: string): Chunk[] => {
  const last = chunks[chunks.length - 1];
  const next = last && last.kind === kind
    ? [...chunks.slice(0, -1), { ...last, text: last.text + text }]
    : [...chunks, { id: (last?.id || 0) + 1, kind, text }];
  let excess = next.reduce((total, chunk) => total + chunk.text.length, 0) - MAX_LENGTH;
  while (excess > 0) {
    const [first, ...others] = next;
    const removed = Math.min(excess, first.text.length);
    next.splice(0, next.length, ...(removed === first.text.length ? others : [{ ...first, text: first.text.slice(removed) }, ...others]));
    excess -= removed;
  }
  return next;
};

interface WebCliModalProps {
  onClose: () => void;
}

// A terminal which runs cwc, compiled to WebAssembly, in the browser. cwc is only downloaded once
// its name is typed, and calls the API with a temporary key deleted when the terminal is closed.
const WebCliModal = ({ onClose }: WebCliModalProps) => {
  const { counterpart, selectedProvider, region, user } = useContext(GlobalContext);
  const t = (key: string, params?: object) => counterpart(`webCli.${key}`, params);
  const fullScreen = useMediaQuery("(max-width: 899.95px)");

  const [chunks, setChunks] = useState<Chunk[]>(() => append([], "info", `${t("welcome")}\n\n`));
  // what the running command printed after its last end of line: the question it asks
  const [question, setQuestion] = useState("");
  const [value, setValue] = useState("");
  const [status, setStatus] = useState<"ready" | "loading" | "running">("ready");

  const session = useRef<CwcSession | null>(null);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(0);
  const draft = useRef("");
  const pending = useRef("");
  const screen = useRef<HTMLDivElement | null>(null);
  const resized = useRef<ResizeObserver | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const measure = useRef<HTMLSpanElement>(null);

  // the whole screen of a program, drawn again when "drawn" changes
  const grid = useRef<TerminalGrid | null>(null);
  const [, setDrawn] = useState(0);
  const size = useRef({ columns: 80, rows: 24 });
  // the program has the keyboard, unless it runs another command which reads lines
  const [grabbed, setGrabbed] = useState(false);
  const signWidth = () => (measure.current?.getBoundingClientRect().width || 80) / 10;

  useEffect(() => {
    const opened = new CwcSession({
      provider: selectedProvider?.name, region: region?.name, version: process.env.REACT_APP_VERSION,
    });
    session.current = opened;
    return () => {
      session.current = null;
      opened.close();
    };
    // one session as long as the terminal is open, for one user
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  // the dialog is only in the page after the first effects
  const onScreen = useCallback((box: HTMLDivElement | null) => {
    screen.current = box;
    resized.current?.disconnect();
    if (!box) return;
    resized.current = new ResizeObserver(() => {
      const style = getComputedStyle(box);
      const width = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const height = box.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      const next = { columns: Math.max(20, Math.floor(width / signWidth())), rows: Math.max(8, Math.floor(height / ROW_HEIGHT)) };
      if (next.columns === size.current.columns && next.rows === size.current.rows) return;
      size.current = next;
      grid.current?.resize(next);
      session.current?.press(["resize"], next);
      setDrawn((current) => current + 1);
    });
    resized.current.observe(box);
  }, []);

  useLayoutEffect(() => {
    if (screen.current) screen.current.scrollTop = screen.current.scrollHeight;
  }, [chunks, question]);

  const print = useCallback((kind: Kind, text: string) => setChunks((current) => append(current, kind, text)), []);

  const flushQuestion = () => {
    const text = pending.current;
    pending.current = "";
    setQuestion("");
    return text;
  };

  const press = (what: Press) => session.current?.press(what, size.current);

  const onOutput = (fd: number, text: string) => {
    if (fd === 2) {
      print("stderr", text);
      return;
    }
    text.split(WHOLE_SCREEN).forEach((part, i) => {
      if (i % 2 === 0) {
        if (grid.current) grid.current.push(part);
        else if (part) printLines(part.replace(SEQUENCES, ""));
        return;
      }
      const rest = flushQuestion();
      if (rest) print("stdout", `${rest}\n`);
      grid.current = part.endsWith("h") ? new TerminalGrid(size.current) : null;
      setGrabbed(true);
      // its size may have changed since the program began
      if (grid.current) press(["resize"]);
    });
    setDrawn((current) => current + 1);
  };

  const printLines = (text: string) => {
    const all = pending.current + text;
    const end = all.lastIndexOf("\n") + 1;
    if (end > 0) print("stdout", all.slice(0, end));
    pending.current = all.slice(end);
    setQuestion(pending.current);
  };

  const runCwc = async (words: string[]) => {
    const opened = session.current;
    if (!opened) return;
    setStatus("loading");
    try {
      opened.load().then(() => setStatus((current) => (current === "loading" ? "running" : current)), () => undefined);
      const written: string[] = [];
      const code = await opened.run(words, size.current, {
        onOutput,
        onWritten: (files) => files.forEach(({ name, data }) => {
          saveAs(new Blob([data as BlobPart]), name);
          written.push(name);
        }),
        onCommand: (running) => {
          setValue("");
          setGrabbed(!running);
        },
      });
      const rest = flushQuestion();
      if (rest || code === INTERRUPTED) print("stdout", `${rest}${code === INTERRUPTED ? "^C" : ""}\n`);
      written.forEach((name) => print("info", `${t("downloaded", { name })}\n`));
    } catch (error: any) {
      const rest = flushQuestion();
      if (rest) print("stdout", `${rest}\n`);
      const reason = error?.response?.data?.error || error?.message || String(error);
      print("failure", `${error instanceof CwcMissingError ? t("missing") : t("loadFailed", { reason })}\n`);
    }
    grid.current = null;
    setGrabbed(false);
    setStatus("ready");
  };

  const submit = () => {
    const line = value;
    setValue("");
    if (status !== "ready") {
      print("stdout", `${flushQuestion()}${line}\n`);
      session.current?.input(line);
      return;
    }

    print("command", `${PROMPT}${line}\n`);
    if (!line.trim()) return;
    if (history.current[history.current.length - 1] !== line) history.current.push(line);
    historyIndex.current = history.current.length;
    draft.current = "";

    const { words, error } = parseCommandLine(line);
    if (error) print("failure", `${t(error)}\n`);
    else if (words[0] === "cwc") runCwc(words);
    else if (words[0] === "clear") setChunks([]);
    else if (words[0] === "help") print("info", `${t("help")}\n`);
    else if (words[0] === "exit") onClose();
    else print("failure", `${t("notFound", { command: words[0] })}\n`);
  };

  const browseHistory = (step: number) => {
    const index = historyIndex.current + step;
    if (index < 0 || index > history.current.length) return;
    if (historyIndex.current === history.current.length) draft.current = value;
    historyIndex.current = index;
    setValue(index === history.current.length ? draft.current : history.current[index]);
  };

  const onChange = (text: string) => {
    // pasted, or typed with the keyboard of a phone
    if (grabbed) {
      press(["text", text]);
      return;
    }
    setValue(text);
    // a failure is told once the command is run
    if (status === "ready" && /^\s*cwc(\s|$)/.test(text)) session.current?.load().catch(() => undefined);
  };

  // Every key goes to the program, except the ones of the browser: to copy, to paste...
  const sendKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const { key, ctrlKey, altKey, shiftKey } = event;
    const sign = Array.from(key).length === 1;
    const ctrl = ctrlKey && !altKey; // both are AltGr
    const copies = ctrl && key.toLowerCase() === "c" && (shiftKey || !!window.getSelection()?.toString());
    if (event.metaKey || (!sign && !KEYS.test(key)) || copies || (ctrl && key.toLowerCase() === "v")) return;
    event.preventDefault();
    event.stopPropagation(); // Escape doesn't close the terminal
    if (sign && !ctrl) press(["text", key]);
    else press(["key", sign ? key.toLowerCase() : key, ctrlKey, altKey, shiftKey]);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (grabbed) {
      sendKey(event);
      return;
    }
    const key = event.key;
    const ctrl = event.ctrlKey && !event.metaKey && !event.altKey;
    if (key === "Enter") submit();
    else if (status === "ready" && key === "ArrowUp") browseHistory(-1);
    else if (status === "ready" && key === "ArrowDown") browseHistory(1);
    else if (ctrl && key.toLowerCase() === "l") setChunks([]);
    else if (ctrl && key.toLowerCase() === "d" && !value) status === "ready" ? onClose() : session.current?.input(null);
    else if (ctrl && key.toLowerCase() === "c" && !window.getSelection()?.toString()) {
      if (status === "ready") print("command", `${PROMPT}${value}^C\n`);
      else session.current?.interrupt();
      setValue("");
      historyIndex.current = history.current.length;
    } else return;
    event.preventDefault();
  };

  // a click gives the focus back to the input, unless it selects some text
  const focusInput = () => {
    if (!window.getSelection()?.toString()) input.current?.focus();
  };

  return (
    <Dialog
      open
      fullWidth
      maxWidth="lg"
      fullScreen={fullScreen}
      disableScrollLock={fullScreen}
      onClose={(_, reason) => reason !== "backdropClick" && onClose()}
      PaperProps={{ className: classes.dialog }}
      aria-labelledby="web-cli-title"
    >
      <div className={classes.titleBar}>
        <span className={classes.title} id="web-cli-title"><FiTerminal /> {t("title")}</span>
        <span className={classes.status} role="status">{t(status)}</span>
        {status !== "ready" && (
          <button type="button" className={`${classes.button} ${classes.stop}`} title={t("stop")} aria-label={t("stop")} onClick={() => { session.current?.interrupt(); input.current?.focus(); }}>
            <FiSquare />
          </button>
        )}
        <button type="button" className={classes.button} title={t("clear")} aria-label={t("clear")} onClick={() => { setChunks([]); input.current?.focus(); }}>
          <FiSlash />
        </button>
        <button type="button" className={classes.button} title={t("close")} aria-label={t("close")} onClick={onClose}>
          <FiX />
        </button>
      </div>
      <div ref={onScreen} className={`${classes.screen} ${grid.current ? classes.fullScreen : ""}`} onClick={focusInput}>
        <span ref={measure} className={classes.measure} aria-hidden>MMMMMMMMMM</span>
        {grid.current ? <FullScreen grid={grid.current} signWidth={signWidth} onPress={press} /> : (
          <pre className={classes.output} role="log" aria-label={t("output")}>
            {chunks.map(({ id, kind, text }) => <span key={id} className={KIND_CLASSES[kind]}>{text}</span>)}
          </pre>
        )}
        <div className={classes.line}>
          <span className={classes.prompt}>{status === "ready" ? PROMPT : question}</span>
          <input
            ref={input}
            className={classes.input}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={onKeyDown}
            aria-label={t("input")}
            autoFocus
            autoCapitalize="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
          />
        </div>
      </div>
    </Dialog>
  );
};

export default WebCliModal;
