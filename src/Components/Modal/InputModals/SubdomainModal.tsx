import React from "react";
import BaseModal from "./BaseModal";

interface SubdomainModalProps {
  onClick: (index: any, value: any) => void;
  [prop: string]: any;
}

const SubdomainModal = (props: SubdomainModalProps) => (
    <BaseModal
        {...props}
        inputs={[
            { key: 'value', label: 'dashboard.addEnvironement.inputs.subdomains.placeholder' }
        ]}
        onSave={(index: any, value: any) => props.onClick(index, value)}
    />
);

export default SubdomainModal;
