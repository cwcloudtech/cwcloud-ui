import React from 'react';
import TapAndPlayIcon from '@mui/icons-material/TapAndPlay';
import CustomIcon from './CustomIcon';

interface CustomPairIconProps {
  title: string;
  onClick: (e: any) => void;
}

const CustomPairIcon = (props: CustomPairIconProps) => (
    <CustomIcon
        IconComponent={TapAndPlayIcon}
        title={props.title}
        onClick={props.onClick}
        iconClass="pairBtn"
    />
);

export default CustomPairIcon
