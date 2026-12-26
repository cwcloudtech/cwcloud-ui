import React from "react";
import GenericTable from "./GenericTable";

interface HttpHeadersTableProps {
  addNewHeader: () => void;
  headers: { name: string; value: string; }[];
  editHeader: (index: any) => void;
  deleteHeader: (index: any) => void;
}

const HttpHeadersTable = (props: HttpHeadersTableProps) => {
    const columns = [
        { 
            header: "dashboard.monitor.inputs.headerName.title", 
            accessor: (header: any) => header.name 
        },
        { 
            header: "dashboard.monitor.inputs.headerValue.title", 
            accessor: (header: any) => header.value
        }
    ];

    return (
        <GenericTable
            title="dashboard.monitor.inputs.headers.title"
            addNewItem={props.addNewHeader}
            items={props.headers}
            columns={columns}
            noItemsMessage="dashboard.monitor.inputs.headers.noHeaders"
            editItem={props.editHeader}
            deleteItem={props.deleteHeader}
        />
    );
};

export default HttpHeadersTable;
