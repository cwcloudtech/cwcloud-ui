import React, { useContext } from "react";
import Editor from "@monaco-editor/react";
import { Row, Col } from "reactstrap";
import EditorActions from "./EditorActions";
import GlobalContext from "../../Context/GlobalContext";

interface EditorBoxProps {
  title: React.ReactNode;
  textToCopy?: string;
  handleFullScreen?: () => void;
  height?: string;
  language: string;
  value: string;
  onChange: (...args: any[]) => any;
  readOnly?: any;
  defaultValue?: string;
}

const EditorBox = (props: EditorBoxProps) => {
  const context = useContext(GlobalContext);
  const _mode = context.mode;
  const isDark = _mode === "dark";
  return (
    <Row>
      <Col> 
        <div style={{ background: isDark ? "#111a2b" : "#0a6eb4", padding: "10px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center", borderTopLeftRadius: "10px", borderTopRightRadius: "10px"  }}>
            <div>{props.title}</div>
            <EditorActions textToCopy={props.textToCopy} handleFullScreen={props.handleFullScreen} />
        </div>
        <Editor
          height="500px"
          theme="vs-dark"
          language={props.language}
          value={props.value}
          onChange={props.onChange}
        />
      </Col>
    </Row>
  );
};

export default EditorBox;
