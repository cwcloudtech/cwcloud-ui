import FolderOpenOutlinedIcon from '@mui/icons-material/FolderOpenOutlined';
import counterpart from 'counterpart';
import CustomIcon from './CustomIcon';

interface CustomExploreIconProps {
  onClick: (e: any) => void;
}

const CustomExploreIcon = (props: CustomExploreIconProps) => (
    <CustomIcon
        IconComponent={FolderOpenOutlinedIcon}
        title={counterpart("dashboard.explorer.explore")}
        onClick={props.onClick}
        iconClass="viewBtn"
    />
);

export default CustomExploreIcon
