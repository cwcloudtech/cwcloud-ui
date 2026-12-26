import * as React from "react";
import axios from "../../utils/axios";
import { toast } from "react-toastify";
import GlobalContext from "../../Context/GlobalContext";
import { useParams } from "react-router-dom";


function useDeleteResource(props: any) {
    const [deletionLoading, setDeletionLoading] = React.useState(false);
    const [selectedDeletionItems, setSelectedDeletionItems] = React.useState<any[]>([]);
    const [selectedResource, setSelectedResource] = React.useState<{ name: any; namespace: any; kind: any; cluster_id: string | undefined; } | null>(null);
    const [showConfirmDeleteModal, setShowConfirmDeleteModal] = React.useState(false);
    const [multiSelection, setMultiSelection] = React.useState(false);
    const { counterpart } = React.useContext(GlobalContext);
    const { clusterId } = useParams();

    const preDeleteSelectionHandler = (selectedItems: any) => {
        setMultiSelection(true);
        setShowConfirmDeleteModal(true);
        let newArr: any[] = [];
        selectedItems.map((item: any) => {
            const values = item.split("#/#")
            newArr.push({
                name: values[0],
                namespace: values[1],
                kind: props.kind,
                cluster_id: clusterId
            })
            return null;
        })
        setSelectedDeletionItems(newArr);
    };

    const onPreDeleteHandler = (name: any, namespace: any) => {
        setSelectedResource({
            name: name,
            namespace: namespace,
            kind: props.kind,
            cluster_id: clusterId
        })
        setShowConfirmDeleteModal(true)
    }

    const deleteResourcesHandler = async () => {
        setDeletionLoading(true)
        new Promise<any[]>((r, j) => {
            const deletedResources: any[] = []
            selectedDeletionItems.forEach((deleteSchema, index) => {
                deletedResources.push(deleteSchema)
                if (index === selectedDeletionItems.length - 1) {
                    r(deletedResources)
                }
                axios.delete(`/admin/kubernetes/object`, { data: deleteSchema })
                    .then(() => {
                        deletedResources.push(deleteSchema)
                        if (index === selectedDeletionItems.length - 1) {
                            r(deletedResources)
                        }
                    })
                    .catch(() => {
                        if (index === selectedDeletionItems.length - 1) {
                            r(deletedResources)
                        }
                    })
            })
        })
            .then((deleted_resources) => {
                let newArr = props.resources.filter((item: any) => !deleted_resources.some((dr: any) => item.name === dr.name && item.namespace === dr.namespace));
                props.setResources(newArr)
                props.setFiltredResources(newArr)
                if (deleted_resources.length > 0) {
                    toast.success(counterpart('dashboard.kubernetesDashboardPages.common.deletedAllResourcesSuccess'))
                }

                setDeletionLoading(false)
                setShowConfirmDeleteModal(false)
            })
            .finally(() => {
                setMultiSelection(false)
            })
    };

    const deleteResourceHandler = () => {
        setDeletionLoading(true)
        axios.delete(`/admin/kubernetes/object`, { data: selectedResource }).then(response => {
            const newArr = props.resources.filter((item: any) => item.name !== selectedResource!.name || item.namespace !== selectedResource!.namespace);
            props.setResources(newArr)
            props.setFiltredResources(newArr)
            toast.success(counterpart('dashboard.kubernetesDashboardPages.common.deletedResourceSuccess'))
            setShowConfirmDeleteModal(false)
            setDeletionLoading(false)
        }).catch((err: any) => {
            setShowConfirmDeleteModal(false)
            setDeletionLoading(false)
        })
    }

    return {
        deletionLoading,
        showConfirmDeleteModal,
        multiSelection,
        selectedResource,
        setMultiSelection,
        setShowConfirmDeleteModal,
        preDeleteSelectionHandler,
        onPreDeleteHandler,
        deleteResourcesHandler,
        deleteResourceHandler,
    };
}

export default useDeleteResource;
