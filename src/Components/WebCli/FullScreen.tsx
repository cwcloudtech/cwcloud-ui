import { memo, useRef } from "react";
import { Row, Style, TerminalGrid, partsOf } from "../../utils/terminalGrid";
import type { Press } from "./cwc.worker";
import classes from "./WebCli.module.css";

/** The height of a row in pixels, so that the lines of the frames touch. WebCli.module.css has it too. */
export const ROW_HEIGHT = 15;

const classOf = ({ bold, dim, italic, underline, reverse, color, background }: Style) =>
  [
    bold && classes.bold, dim && classes.dim, italic && classes.italic, underline && classes.underline, reverse && classes.reverse,
    typeof color === "number" && classes[`color${color}`], typeof background === "number" && classes[`background${background}`],
  ].filter(Boolean).join(" ") || undefined;

// A row changes in place: its version tells when to draw it again.
const GridRow = memo(({ row }: { row: Row; version: number }) => (
  <div className={classes.row}>
    {partsOf(row).map(({ text, style, width }, i) => (
      <span
        key={i}
        className={classOf(style)}
        style={{
          color: typeof style.color === "string" ? style.color : undefined,
          background: typeof style.background === "string" ? style.background : undefined,
          ...(width && { display: "inline-block", width: `${width}ch` }),
        }}
      >
        {text}
      </span>
    ))}
  </div>
));

interface FullScreenProps {
  grid: TerminalGrid;
  /** The width of a sign, in pixels. */
  signWidth: () => number;
  onPress: (press: Press) => void;
}

/** The whole screen of a program, with the mouse. */
const FullScreen = ({ grid, signWidth, onPress }: FullScreenProps) => {
  const wheel = useRef(0);

  const onClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.getSelection()?.toString()) return;
    const box = event.currentTarget.getBoundingClientRect();
    onPress(["click", Math.floor((event.clientX - box.left) / signWidth()), Math.floor((event.clientY - box.top) / ROW_HEIGHT)]);
  };

  // one step for three rows
  const onWheel = (event: React.WheelEvent) => {
    wheel.current += event.deltaMode ? event.deltaY * ROW_HEIGHT : event.deltaY;
    const steps = Math.trunc(wheel.current / (3 * ROW_HEIGHT));
    wheel.current -= steps * 3 * ROW_HEIGHT;
    for (let i = 0; i < Math.min(Math.abs(steps), 10); i++) onPress(["wheel", steps]);
  };

  return (
    <div className={classes.grid} onClick={onClick} onWheel={onWheel}>
      {grid.rows.map((row, i) => <GridRow key={i} row={row} version={row.version} />)}
    </div>
  );
};

export default FullScreen;
