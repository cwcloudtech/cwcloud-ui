import React from 'react';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import counterpart from 'counterpart';
import CustomIcon from './CustomIcon';

interface CustomDeleteIconProps {
  onClick: (...args: any[]) => any;
  style?: { marginRight: string; };
}

const CustomDeleteIcon = (props: CustomDeleteIconProps) => (
    <CustomIcon
        IconComponent={DeleteIcon}
        title={counterpart("common.button.delete")}
        onClick={props.onClick}
        iconClass="deleteBtn"
    />
);

export default CustomDeleteIcon