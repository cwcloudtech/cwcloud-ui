import React, { useContext } from "react";
import { Col } from "reactstrap";
import GlobalContext from "../../../Context/GlobalContext";
import classes from "./MiniCardComponent.module.css";
import '../../../common.css';

interface MiniCardComponentProps {
  className?: string;
  instancetitle: string;
  value?: any;
  onClick: () => void;
  checked: boolean;
}

function MiniCardComponent({ className = "", instancetitle, value, onClick, checked }: MiniCardComponentProps) {
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    return (
        <Col
            className={_mode === 'dark'? (checked ? [classes.darkContainer, classes.darkContainerChecked].join(" ") : [classes.darkContainer, className].join(" ")):
            (checked ? [classes.miniContainer, classes.miniContainerChecked].join(" ") : [classes.miniContainer, className].join(" "))}
            onClick={onClick}
            md='2'
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '10px' }}
        >
            <div>
                <h5 className={checked ? classes.spanChecked : classes.instancetitle}>{instancetitle}</h5>
                {value ? <h5 className={checked ? classes.valueChecked : classes.value}>{value}</h5> : null}
            </div>
        </Col>
    );
}

export default MiniCardComponent;
