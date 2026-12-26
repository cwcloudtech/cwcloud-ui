import React from "react";
import { NavLink } from "react-router-dom";
import Translate from "../../../Translate/Translate";
import { Col, Container, Row } from "reactstrap";
import LoadingButton from "../../../LoadingButton/LoadingButton";
import classes from "./style.module.css";
import '../../../../common.css'
import ErrorCard from "../ErrorCard/ErrorCard";
import EditorBox from "../../../EditorBox/EditorBox";

interface UpdateYamlProps {
  yamlValue: string;
  setYamlValue: React.Dispatch<React.SetStateAction<string>>;
  setSelectedObject: React.Dispatch<any>;
  updateLoading: boolean;
  updateYaml: () => void;
  selectedObject: any;
  translation: { backToExplore: string; updateTitle: string; };
  error?: any;
}

export default function UpdateYaml({
  yamlValue,
  setYamlValue,
  setSelectedObject,
  updateLoading,
  updateYaml,
  selectedObject,
  translation,
  error
}: UpdateYamlProps) {

  return (
    <Container style={{ padding: "0" }}>
      <Row>
        <Col>
          <div className="goBack">
            <NavLink to={{}}
              onClick={() => setSelectedObject(undefined)}
              className="link"
            >
              <i
                className="fa-solid fa-arrow-left iconStyle"
              ></i>
              <Translate content={translation.backToExplore} />
            </NavLink>
          </div>
        </Col>
      </Row>
      <div style={{ marginTop: "20px" }}>
        <EditorBox
          title={<span><Translate content={translation.updateTitle}/>{selectedObject.name}</span>}
          language="yaml"
          value={yamlValue}
          onChange={(value, event) => {
            setYamlValue(value);
          }}
        />
      </div>
      {
        error && (
          <div style={{ margin: "22px 10px 10px 10px" }}>
            <ErrorCard error={error} />
          </div>
        )
      }
      <Row style={{ marginTop: "20px", marginBottom: "20px" }}>
        <Col
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LoadingButton
            color={"error"}
            className={classes.actionButton}
            loading={updateLoading}
            icon={"fa-solid fa-xmark"}
            onClick={() => {
              setYamlValue("");
              setSelectedObject(undefined);
            }}
          >
            <Translate content="common.button.cancel" />
          </LoadingButton>
          <LoadingButton
            className={classes.actionButton}
            loading={updateLoading}
            icon={"fa-solid fa-pen"}
            onClick={() => updateYaml()}
          >
            <Translate content="dashboard.kubernetesDashboardPages.common.updateYaml" />
          </LoadingButton>
        </Col>
      </Row>
    </Container>
  );
}
