import { useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Dialog, useMediaQuery } from "@mui/material";
import { FiSlash, FiSquare, FiTerminal, FiX } from "react-icons/fi";
import GlobalContext from "../../Context/GlobalContext";
import { parseCommandLine } from "../../utils/commandLine";
import { saveAs } from "../../utils/fileApiDownloader";
import { CwcMissingError, CwcSession, INTERRUPTED } from "./cwcSession";
import classes from "./WebCli.module.css";

const PROMPT = "$ ";
// The beginning of a very long output is dropped.
const MAX_LENGTH = 300000;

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
  const screen = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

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

  const onOutput = (fd: number, text: string) => {
    if (fd === 2) {
      print("stderr", text);
      return;
    }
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
      const { code, written } = await opened.run(words, { onOutput });
      const rest = flushQuestion();
      if (rest || code === INTERRUPTED) print("stdout", `${rest}${code === INTERRUPTED ? "^C" : ""}\n`);
      written.forEach(({ name, data }) => {
        saveAs(new Blob([data as BlobPart]), name);
        print("info", `${t("downloaded", { name })}\n`);
      });
    } catch (error: any) {
      const rest = flushQuestion();
      if (rest) print("stdout", `${rest}\n`);
      const reason = error?.response?.data?.error || error?.message || String(error);
      print("failure", `${error instanceof CwcMissingError ? t("missing") : t("loadFailed", { reason })}\n`);
    }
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
    setValue(text);
    // a failure is told once the command is run
    if (status === "ready" && /^\s*cwc(\s|$)/.test(text)) session.current?.load().catch(() => undefined);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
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
          <button type="button" className={`${classes.button} ${classes.stop}`} title={t("stop")} aria-label={t("stop")} onClick={() => session.current?.interrupt()}>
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
      <div ref={screen} className={classes.screen} onClick={focusInput}>
        <pre className={classes.output} role="log" aria-label={t("output")}>
          {chunks.map(({ id, kind, text }) => <span key={id} className={KIND_CLASSES[kind]}>{text}</span>)}
        </pre>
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
