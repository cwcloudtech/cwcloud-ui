import React from 'react';
import EditIcon from '@mui/icons-material/Edit';
import counterpart from 'counterpart';
import CustomIcon from './CustomIcon';

interface CustomEditIconProps {
  onClick: (e: any) => void;
  title?: string;
}

const CustomEditIcon = (props: CustomEditIconProps) => (
    <CustomIcon
        IconComponent={EditIcon}
        title={counterpart("common.button.edit")}
        onClick={props.onClick}
        iconClass="editBtn"
    />
);

export default CustomEditIcon