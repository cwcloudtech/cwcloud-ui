import React from 'react';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import CustomIcon from './CustomIcon';

interface CustomViewIconProps {
  title: string;
  onClick: () => void;
}

const CustomViewIcon = (props: CustomViewIconProps) => (
    <CustomIcon
        IconComponent={VisibilityOutlinedIcon}
        title={props.title || 'View'}
        onClick={props.onClick}
        iconClass="viewBtn"
    />
);

export default CustomViewIcon