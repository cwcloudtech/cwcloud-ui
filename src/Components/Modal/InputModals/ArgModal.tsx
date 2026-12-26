import React from "react";
import BaseModal from "./BaseModal";

interface ArgModalProps {
  onClick: (index: any, value: any) => void;
  [prop: string]: any;
}

const ArgModal = (props: ArgModalProps) => (
    <BaseModal
        {...props}
        inputs={[
            { key: 'value', label: 'dashboard.function.inputs.args.placeholder' }
        ]}
        onSave={(index: any, value: any) => props.onClick(index, value)}
    />
);

export default ArgModal;
