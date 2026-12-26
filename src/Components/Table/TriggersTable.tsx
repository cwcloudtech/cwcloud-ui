import React from "react";
import GenericTable from "./GenericTable";

interface TriggersTableProps {
  addNewTrigger: () => void;
  triggers: string[];
  editTrigger: (index: any) => void;
  deleteTrigger: (index: any) => void;
}

const TriggersTable = (props: TriggersTableProps) => {
    return (
        <GenericTable
            title="dashboard.iot.inputs.triggers.title"
            addNewItem={props.addNewTrigger}
            items={props.triggers}
            columns={[
                { 
                    header: "dashboard.iot.inputs.triggers.triggerId.name", 
                    accessor: (trigger: any) => trigger 
                }
            ]}
            noItemsMessage="dashboard.iot.inputs.triggers.noTriggers"
            editItem={props.editTrigger}
            deleteItem={props.deleteTrigger}
        />
    );
};

export default TriggersTable;
