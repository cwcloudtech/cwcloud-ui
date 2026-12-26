import React from "react";
import GenericTable from "./GenericTable";

interface SubdomainTableProps {
  addNewSubdomain: () => void;
  subdomains: string[];
  editSubdomain: (index: any) => void;
  deleteSubdomain: (index: any) => void;
}

const SubdomainTable = (props: SubdomainTableProps) => {

    return (
        <GenericTable
            title="dashboard.addEnvironement.inputs.subdomains.title"
            addNewItem={props.addNewSubdomain}
            items={props.subdomains}
            columns={[
                { 
                    header: "dashboard.addEnvironement.inputs.subdomains.title", 
                    accessor: (subdomain: any) => subdomain 
                }
            ]}
            noItemsMessage="dashboard.addEnvironement.inputs.subdomains.noSubdomains"
            editItem={props.editSubdomain}
            deleteItem={props.deleteSubdomain}
        />
    );
};

export default SubdomainTable;
