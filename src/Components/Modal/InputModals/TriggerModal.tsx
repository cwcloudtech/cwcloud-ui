import React from "react";
import BaseModal from "./BaseModal";

interface TriggerModalProps {
  onClick: (index: any, value: any) => void;
  [prop: string]: any;
}

const TriggerModal = (props: TriggerModalProps) => (
    <BaseModal
        {...props}
        inputs={[
            { key: 'value', label: 'dashboard.iot.inputs.triggers.triggerId.placeholder' }
        ]}
        onSave={(index: any, value: any) => props.onClick(index, value)}
    />
);

export default TriggerModal;
