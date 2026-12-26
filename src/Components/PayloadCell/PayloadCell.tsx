import { useContext } from "react";
import Tooltip from "@mui/material/Tooltip";
import { toast } from "react-toastify";
import GlobalContext from "../../Context/GlobalContext";
import CustomCopyIcon from "../CustomIcon/CustomCopyIcon";
import { payloadPreview, payloadText } from "../../utils/payload";
import classes from "./PayloadCell.module.css";

interface PayloadCellProps {
  value?: any;
  emptyLabel?: string;
}

// A payload (JSON or text) in a table cell: truncated with "..." to the width of the
// column, whole in the tooltip, with a button to copy it.
function PayloadCell({ value, emptyLabel = "" }: PayloadCellProps) {
  const { counterpart } = useContext(GlobalContext);
  const text = payloadText(value);

  if (text === "") return <span>{emptyLabel}</span>;

  const copy = (e: any) => {
    e.stopPropagation();
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(text)
      .then(() => toast.success(counterpart("common.payload.copied")))
      .catch(() => {});
  };

  return (
    <div className={classes.cell}>
      <Tooltip title={<pre className={classes.preview}>{payloadPreview(value)}</pre>} placement="bottom-start" classes={{ tooltip: classes.tooltip }}>
        <span className={classes.text}>{text.slice(0, 300)}</span>
      </Tooltip>
      <span className={classes.copy}>
        <CustomCopyIcon onClick={copy} title={counterpart("common.payload.copy")} />
      </span>
    </div>
  );
}

export default PayloadCell;
