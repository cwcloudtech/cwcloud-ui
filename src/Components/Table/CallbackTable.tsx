import React, { useEffect, useState } from "react";
import GenericTable from "./GenericTable";
import { isEmpty } from "../../utils/common";

interface CallbackTableProps {
  callbacks: { endpoint: string; type: string; }[];
  addNewCallback: () => void;
  editCallback: (index: any) => void;
  deleteCallback: (index: any) => void;
}

const CallbackTable = (props: CallbackTableProps) => {
    const [showToken, setShowToken] = useState(false);

    useEffect(() => {
        props.callbacks?.forEach((callback: any) => {
            if (!isEmpty(callback.token)) {
                setShowToken(true);
            }
        });
    }, [props.callbacks]);

    const columns = [
        { 
            header: "dashboard.function.inputs.callbacks.callbackEndpoint", 
            accessor: (callback: any) => callback.endpoint 
        },
        { 
            header: "dashboard.function.inputs.callbacks.callbackType", 
            accessor: (callback: any) => callback.type.toUpperCase() 
        }
    ];

    if (showToken) {
        columns.splice(1, 0, { 
            header: "dashboard.function.inputs.callbacks.callbackToken", 
            accessor: () => "****" 
        });
    }

    return (
        <GenericTable
            title="dashboard.function.inputs.callbacks.title"
            addNewItem={props.addNewCallback}
            items={props.callbacks}
            columns={columns}
            noItemsMessage="dashboard.function.inputs.callbacks.noCallbacks"
            editItem={props.editCallback}
            deleteItem={props.deleteCallback}
        />
    );
};

export default CallbackTable;
