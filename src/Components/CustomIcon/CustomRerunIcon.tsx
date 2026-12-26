import React from 'react';
import AutorenewOutlinedIcon from '@mui/icons-material/AutorenewOutlined';
import CustomIcon from './CustomIcon';

interface CustomRerunIconProps {
  title: string;
  onClick: () => void;
}

const CustomRerunIcon = (props: CustomRerunIconProps) => (
    <CustomIcon
        IconComponent={AutorenewOutlinedIcon}
        title={props.title}
        onClick={props.onClick}
        iconClass="rerunBtn"
    />
);

export default CustomRerunIcon
