import React from "react";
import GenericTable from "./GenericTable";

interface ArgTableProps {
  addNewArg: () => void;
  args: string[];
  editArg: (index: any) => void;
  deleteArg: (index: any) => void;
}

const ArgTable = (props: ArgTableProps) => {
    return (
        <GenericTable
            title="dashboard.function.inputs.args.title"
            addNewItem={props.addNewArg}
            items={props.args}
            columns={[
                { 
                    header: "dashboard.function.inputs.args.name", 
                    accessor: (arg: any) => arg 
                }
            ]}
            noItemsMessage="dashboard.function.inputs.args.noArgs"
            editItem={props.editArg}
            deleteItem={props.deleteArg}
        />
    );
};

export default ArgTable;
