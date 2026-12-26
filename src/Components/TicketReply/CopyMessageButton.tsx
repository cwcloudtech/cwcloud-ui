import React, { useContext } from 'react';
import { Tooltip } from '@mui/material';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import { toast } from 'react-toastify';
import GlobalContext from '../../Context/GlobalContext';
import colors from '../../Context/Colors';

interface CopyMessageButtonProps {
  text: any;
}

// Copies the raw text (markdown) of a support ticket message to the clipboard.
const CopyMessageButton = ({ text }: CopyMessageButtonProps) => {
  const { counterpart, mode } = useContext(GlobalContext);
  const label = counterpart('common.message.copyMessage');

  const copy = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(text || '')
      .then(() => toast.success(counterpart('common.message.messageCopied')))
      .catch(() => {});
  };

  return (
    <Tooltip title={label} placement="top">
      <button
        type="button"
        aria-label={label}
        onClick={copy}
        style={{ background: 'none', border: 'none', padding: '0 2px', margin: 0, cursor: 'pointer', color: colors.secondText[mode], verticalAlign: 'middle', lineHeight: 1 }}
      >
        <ContentCopyOutlinedIcon style={{ fontSize: '15px', color: colors.secondText[mode] }} />
      </button>
    </Tooltip>
  );
};

export default CopyMessageButton;
