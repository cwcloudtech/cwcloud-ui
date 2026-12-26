import React from "react";
import BaseModal from "./BaseModal";

interface HttpHeaderModalProps {
  [prop: string]: any;
}

const HttpHeaderModal = (props: HttpHeaderModalProps) => (
    <BaseModal
        {...props}
        inputs={[
            { key: 'name', label: 'dashboard.monitor.inputs.headerName.placeholder' },
            { key: 'value', label: 'dashboard.monitor.inputs.headerValue.placeholder' }
        ]}
        onSave={(index: any, name: any, value: any) => props.onClick(index, name, value)}
    />
);

export default HttpHeaderModal;
