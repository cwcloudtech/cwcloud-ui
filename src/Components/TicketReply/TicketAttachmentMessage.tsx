import React, { useContext, useEffect, useState } from 'react';
import { Button, Dialog, DialogContent, DialogTitle, IconButton, Tooltip } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import GetAppIcon from '@mui/icons-material/GetApp';
import { Link } from 'react-router-dom';
import axios from '../../utils/axios';
import GlobalContext from '../../Context/GlobalContext';
import colors from '../../Context/Colors';
import Identicon from '../Identicon/Identicon';
import Translate from '../Translate/Translate';
import { formatDateTime } from '../../utils/FormateDate';

const IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp|bmp|avif)$/i;

export const isImageAttachment = (attachment: any) => {
    const mime = String(attachment?.mime_type || '').toLowerCase();
    if (mime.startsWith('image/')) {
        return mime !== 'image/svg+xml';
    }
    return !mime && IMAGE_EXTENSIONS.test(String(attachment?.name || ''));
};

interface TicketAttachmentMessageProps {
  ticket_id: any;
  attachment: any;
  downloadFile: (attachment: any) => void;
  preDeleteFile: (attachment: any) => void;
  is_admin: boolean;
}

/* A file attached to a support ticket, shown as a message of the conversation at
   its upload date, on the side of who sent it: an image as a thumbnail (a click
   shows it larger in a modal, full screen at most), any other file with a
   download button. */
const TicketAttachmentMessage = ({ ticket_id, attachment, downloadFile, preDeleteFile, is_admin }: TicketAttachmentMessageProps) => {
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    const fromAgent = attachment.user?.is_admin === true;
    const isImage = isImageAttachment(attachment);
    const [preview, setPreview] = useState<string | null>(null);
    const [previewFailed, setPreviewFailed] = useState(false);
    const [enlarged, setEnlarged] = useState(false);

    useEffect(() => {
        if (!isImage) {
            return undefined;
        }
        let url: string | null = null;
        let cancelled = false;
        axios.get(`/support/attach-file/${ticket_id}?attachment_id=${attachment.id}`, { responseType: 'blob' })
            .then(response => {
                if (cancelled) {
                    return;
                }
                url = window.URL.createObjectURL(new Blob([response.data], { type: attachment.mime_type || 'image/png' }));
                setPreview(url);
            })
            .catch(() => !cancelled && setPreviewFailed(true));
        return () => {
            cancelled = true;
            if (url) {
                window.URL.revokeObjectURL(url);
            }
        };
    }, [ticket_id, attachment.id, attachment.mime_type, isImage]);

    const row = {
        display: 'flex',
        justifyContent: fromAgent ? 'flex-start' : 'flex-end',
        margin: '14px 0',
    };
    const message: React.CSSProperties = {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        flexDirection: fromAgent ? 'row' : 'row-reverse',
        width: '100%',
        maxWidth: '860px',
    };
    const bubble: React.CSSProperties = {
        backgroundColor: fromAgent ? colors.bubbleAssistant[_mode] : colors.bubbleUser[_mode],
        color: fromAgent ? colors.bubbleAssistantText[_mode] : colors.bubbleUserText[_mode],
        border: `1px solid ${colors.border[_mode]}`,
        borderRadius: '14px',
        [fromAgent ? 'borderTopLeftRadius' : 'borderTopRightRadius']: '4px',
        padding: '10px 12px',
        minWidth: 0,
        maxWidth: 'calc(100% - 42px)',
        boxShadow: colors.shadow[_mode],
        textAlign: 'left',
    };
    const avatar = {
        height: '32px',
        width: '32px',
        flexShrink: 0,
        borderRadius: '50%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.secondBackground[_mode],
        border: `1px solid ${colors.border[_mode]}`,
    };
    const meta: React.CSSProperties = {
        marginTop: '4px',
        fontSize: '12px',
        color: colors.secondText[_mode],
        textAlign: fromAgent ? 'left' : 'right',
        padding: '0 42px',
    };
    const email = attachment.user?.email || '';

    return (
        <div style={row}>
            <div style={{ width: '100%', maxWidth: '860px' }}>
                <div style={{ ...message, justifyContent: 'flex-start' }}>
                    <Tooltip placement="top" title={email}>
                        <div style={avatar}>
                            <Identicon string={email || String(attachment.id)} size={20} />
                        </div>
                    </Tooltip>
                    <div style={bubble} data-testid="ticket-attachment-message">
                        <div style={{ fontSize: '13px', marginBottom: isImage && !previewFailed ? '8px' : '0', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <i className="fa-solid fa-paperclip"></i>
                            <span style={{ wordBreak: 'break-all' }}>{attachment.name}</span>
                            <Button size="small" variant="outlined" startIcon={<GetAppIcon />} onClick={() => downloadFile(attachment)} sx={{ textTransform: 'none', borderRadius: '16px', padding: '2px 10px' }}>
                                <Translate content="dashboard.support.download" />
                            </Button>
                        </div>
                        {isImage && !previewFailed && (
                            preview
                                ? <Tooltip placement="top" title={context.counterpart('dashboard.support.enlarge')}>
                                    <img
                                        src={preview}
                                        alt={attachment.name}
                                        onClick={() => setEnlarged(true)}
                                        data-testid="ticket-attachment-thumbnail"
                                        style={{ display: 'block', maxWidth: 'min(100%, 240px)', maxHeight: '160px', objectFit: 'cover', borderRadius: '8px', border: `1px solid ${colors.border[_mode]}`, cursor: 'pointer' }}
                                    />
                                  </Tooltip>
                                : <div style={{ fontSize: '12px', color: colors.secondText[_mode] }}><Translate content="dashboard.support.loadingPreview" /></div>
                        )}
                    </div>
                </div>
                {preview &&
                    <Dialog open={enlarged} onClose={() => setEnlarged(false)} maxWidth={false} PaperProps={{ sx: { m: 2, maxWidth: 'calc(100vw - 32px)', maxHeight: 'calc(100vh - 32px)', backgroundColor: colors.mainBackground[_mode], color: colors.mainText[_mode] } }}>
                        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 1, pr: 1, fontSize: '15px' }}>
                            <i className="fa-solid fa-paperclip"></i>
                            <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{attachment.name}</span>
                            <Button size="small" variant="outlined" startIcon={<GetAppIcon />} onClick={() => downloadFile(attachment)} sx={{ textTransform: 'none', borderRadius: '16px' }}>
                                <Translate content="dashboard.support.download" />
                            </Button>
                            <IconButton aria-label="close" onClick={() => setEnlarged(false)} sx={{ color: colors.mainText[_mode] }}>
                                <CloseIcon />
                            </IconButton>
                        </DialogTitle>
                        <DialogContent sx={{ p: 1, display: 'flex', justifyContent: 'center' }}>
                            <img
                                src={preview}
                                alt={attachment.name}
                                data-testid="ticket-attachment-large"
                                style={{ display: 'block', maxWidth: '100%', maxHeight: 'calc(100vh - 120px)', objectFit: 'contain', borderRadius: '6px' }}
                            />
                        </DialogContent>
                    </Dialog>
                }
                <p style={meta}>
                    <span>{formatDateTime(attachment.created_at)} </span>
                    {(is_admin || attachment.has_rights) &&
                        <span>| <Link to={{}} onClick={() => preDeleteFile(attachment)} style={{ color: colors.link[_mode] }}><Translate content="common.button.delete" /></Link></span>
                    }
                </p>
            </div>
        </div>
    );
};

export default TicketAttachmentMessage;
