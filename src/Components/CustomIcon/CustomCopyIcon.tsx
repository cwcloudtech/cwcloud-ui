import React from 'react';
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined';
import CustomIcon from './CustomIcon';

interface CustomCopyIconProps {
  title: string;
  onClick: (...args: any[]) => any;
}

const CustomCopyIcon = (props: CustomCopyIconProps) => (
    <CustomIcon
        IconComponent={ContentCopyOutlinedIcon}
        title={props.title}
        onClick={props.onClick}
        iconClass="copyBtn"
    />
);

export default CustomCopyIcon
