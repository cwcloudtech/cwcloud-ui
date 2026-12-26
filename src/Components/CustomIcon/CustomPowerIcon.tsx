import React from 'react';
import PowerSettingsNewOutlinedIcon from '@mui/icons-material/PowerSettingsNewOutlined';
import CustomIcon from './CustomIcon';

interface CustomPowerIconProps {
  title: string;
  onClick: () => void;
}

const CustomPowerIcon = (props: CustomPowerIconProps) => (
    <CustomIcon
        IconComponent={PowerSettingsNewOutlinedIcon}
        title={props.title}
        onClick={props.onClick}
        iconClass="powerBtn"
    />
);

export default CustomPowerIcon
