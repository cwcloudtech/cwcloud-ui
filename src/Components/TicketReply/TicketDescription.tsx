import React, { useContext } from 'react';
import GlobalContext from '../../Context/GlobalContext';
import colors from '../../Context/Colors';
import Markdown from '../Markdown/Markdown';
import CopyMessageButton from './CopyMessageButton';

interface TicketDescriptionProps {
  reply: any;
}

const TicketDescription = (props: TicketDescriptionProps) => {
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    const card: React.CSSProperties = {
        backgroundColor: colors.secondBackground[_mode],
        color: colors.mainText[_mode],
        border: `1px solid ${colors.border[_mode]}`,
        borderLeft: `4px solid ${colors.blue[_mode]}`,
        borderRadius: '10px',
        padding: '16px 20px',
        margin: '16px 0',
        boxShadow: colors.shadow[_mode],
        textAlign: 'left',
        minWidth: 0,
        position: 'relative',
    };

    return (
        <div style={card}>
            <div style={{ position: 'absolute', top: '8px', right: '10px' }}>
                <CopyMessageButton text={props.reply.message} />
            </div>
            <Markdown>{props.reply.message}</Markdown>
        </div>
    )
}

export default TicketDescription
