import React from 'react';
import LinkIcon from '@mui/icons-material/Link';
import CustomIcon from './CustomIcon';

interface CustomLinkIconProps {
  title: string;
  onClick: (e: any) => void;
}

const CustomLinkIcon = (props: CustomLinkIconProps) => (
    <CustomIcon
        IconComponent={LinkIcon}
        title={props.title}
        onClick={props.onClick}
    />
);

export default CustomLinkIcon
