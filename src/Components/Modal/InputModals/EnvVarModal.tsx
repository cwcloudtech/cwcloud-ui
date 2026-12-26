import React from "react";
import BaseModal from "./BaseModal";

interface EnvModalProps {
  onClick: (index: any, key: any, value: any) => void;
  [prop: string]: any;
}

const EnvModal = (props: EnvModalProps) => (
    <BaseModal
        {...props}
        inputs={[
            { key: 'name', label: 'dashboard.function.inputs.env_vars.envVarName' },
            { key: 'value', label: 'dashboard.function.inputs.env_vars.envVarValue' }
        ]}
        onSave={(index: any, name: any, value: any) => props.onClick(index, name, value)}
    />
);

export default EnvModal;
