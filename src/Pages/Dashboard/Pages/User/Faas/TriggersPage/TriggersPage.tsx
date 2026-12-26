import React, { useContext, useState, useEffect } from 'react';
import LoadingButton from "../../../../../../Components/LoadingButton/LoadingButton";
import CardComponent from "../../../../../../Components/Cards/CardComponent/CardComponent";
import { Link } from "react-router-dom";
// import classes from "./TriggersPage.module.css";
import '../../../../../../common.css';
import { Row, Col } from "reactstrap";
import { TextField } from "@mui/material";
import axios from "../../../../../../utils/axios"
import GlobalContext from '../../../../../../Context/GlobalContext';
import CustomDeleteIcon from '../../../../../../Components/CustomIcon/CustomDeleteIcon';
import DataTable from '../../../../../../Components/Table/DataTable';
import { toast } from 'react-toastify';
import Translate from '../../../../../../Components/Translate/Translate';
import Tooltip from '@mui/material/Tooltip';
import Fade from '@mui/material/Fade';
import InputAdornment from '@mui/material/InputAdornment';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import DeleteModal from "../../../../../../Components/Modal/DeleteModal";
import filteredListWithoutRemovedElement from "../../../../../../utils/filter";
import sliceIfNeeded from "../../../../../../utils/stringSlice";
import CustomCopyIcon from '../../../../../../Components/CustomIcon/CustomCopyIcon';
import type { GridColDef } from "@mui/x-data-grid";

interface TriggersPageProps {
  containerStyles?: any;
}

function TriggersPage(props: TriggersPageProps) {
    const context = useContext(GlobalContext);
    const { counterpart } = React.useContext(GlobalContext);
    const [triggers, setTriggers] = useState<any[]>([])
    const [filteredTriggers, setFilteredTriggers] = useState<any[]>([])
    const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false)
    const [showConfirmTruncateModal, setShowConfirmTruncateModal] = useState(false)
    const [loadingDelete, setLoadingDelete] = useState(false)
    const [selectedTrigger, setSelectedTrigger] = useState<any>(null)
    const columns: GridColDef[] = [
        { field: 'id', headerName: context.counterpart("dashboard.table.id"), width: 330, renderCell: (params) => (params.id) },
        { field: 'function_id', headerName: context.counterpart("dashboard.table.function"), width: 330, renderCell: (params) => (<Link to={`/function/${params.row.content.function_id}`}>{params.row.content.function_id}</Link>) },
        { field: 'kind', headerName: context.counterpart("dashboard.trigger.table.kind"), width: 100, renderCell: (params) => (params.row.content.kind) },
        { field: 'name', headerName: context.counterpart("dashboard.trigger.table.name"), width: 100, renderCell: (params) => (params.row.content.name) },
        { field: 'cron_expr', headerName: context.counterpart("dashboard.trigger.table.cronExpr"), width: 90, renderCell: (params) => (params.row.content.cron_expr ? params.row.content.cron_expr : 'not a cron') },
        { field: 'actions', headerName: context.counterpart("dashboard.table.actions"), width: 70, renderCell: (params) => {
                const onClick = (e: any) => {
                    e.stopPropagation();
                    predeleteTriggerHandler(params.id)
                };
                const copyTriggerId = (e: any) => {
                    e.stopPropagation();
                    navigator.clipboard.writeText(String(params.id))
                    toast.success(counterpart('dashboard.trigger.message.successCopyTriggerId'))
                }
                return (
                    <React.Fragment>
                        <CustomCopyIcon onClick={copyTriggerId} title={context.counterpart('dashboard.trigger.actions.copyTriggerId')} />
                        &nbsp;
                        <CustomDeleteIcon onClick={onClick} />
                    </React.Fragment>
                )
            }
        },
        { field: 'args', headerName: context.counterpart("dashboard.table.args"), width: 350, renderCell: (params) => (<span title={JSON.stringify(params.row.content.args)}>{sliceIfNeeded(JSON.stringify(params.row.content.args), 50)}</span>) },
        { field: 'created_at', headerName: context.counterpart("dashboard.table.createdAt"), width: 230, renderCell: (params) => (params.row.created_at) },
        { field: 'updated_at', headerName: context.counterpart("dashboard.table.updatedAt"), width: 230, renderCell: (params) => (params.row.updated_at) }
    ];
    useEffect(() => {
        context.setIsGlobal(true)
        axios.get("/faas/triggers")
            .then(res => {
                setTriggers(res.data.results)
                setFilteredTriggers(res.data.results)
            })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showConfirmDeleteModal])

    const predeleteTriggerHandler = (triggerId: string | number) => {
        const triggerIndex = triggers.findIndex(e => e.id === triggerId)
        setSelectedTrigger(triggers[triggerIndex])
        setShowConfirmDeleteModal(true)
    }

    const truncateTriggersHandler = () => {
        setLoadingDelete(true)
        axios.delete(`/faas/triggers`)
            .then(res => {
                toast.success(counterpart('dashboard.trigger.message.successTruncate'))
                setTriggers([])
                setFilteredTriggers([])
                setLoadingDelete(false)
                setShowConfirmTruncateModal(false)
            })
            .catch((err: any) => {
                setLoadingDelete(false)
            })
    }
    const preTruncateTriggersHandler = () => {
        setShowConfirmTruncateModal(true)
    }
    const deleteTriggerHandler = (triggerId: any[]) => {
        setLoadingDelete(true)
        axios.delete(`/faas/trigger/${selectedTrigger.id}`)
            .then(res => {
                toast.success(counterpart('dashboard.trigger.message.successDelete'))
                setTriggers(filteredListWithoutRemovedElement(triggerId, triggers))
                setFilteredTriggers(filteredListWithoutRemovedElement(triggerId, filteredTriggers))
                setLoadingDelete(false)
                setShowConfirmDeleteModal(false)
            })
            .catch((err: any) => {
                setLoadingDelete(false)
            })
    }

    const filterInvocations = (f: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const searchQuery = f.target.value.trim() 
        if (searchQuery === "" ) {
            setFilteredTriggers(triggers)
        } else {
            var filteredTriggers = triggers.filter(trigger => trigger.content.function_id.includes(searchQuery) || trigger.id.includes(searchQuery) || trigger.content.name.includes(searchQuery))
            setFilteredTriggers(filteredTriggers)
        }
    }

    return (
        <CardComponent
            containerStyles={props.containerStyles}
            title={context.counterpart('dashboard.trigger.title.main')}
        >
            <DeleteModal resourceName={context.counterpart('dashboard.trigger.title.single').toLowerCase()} isOpen={showConfirmDeleteModal} toggle={() => setShowConfirmDeleteModal(!showConfirmDeleteModal)} onDelete={deleteTriggerHandler} name={selectedTrigger?.name} loading={loadingDelete} />
            <DeleteModal resourceName={context.counterpart('dashboard.trigger.allTriggers').toLowerCase()} isOpen={showConfirmTruncateModal} toggle={() => setShowConfirmTruncateModal(!showConfirmTruncateModal)} onDelete={truncateTriggersHandler} loading={loadingDelete} />
            <Row>
                <Col>
                    <div style={{ paddingBottom: "20px"  }} className="envCreation">
                        <TextField
                            style={{ marginRight: "5px" }}
                            onChange={(f) => filterInvocations(f) }
                            label={context.counterpart('dashboard.table.filter')}
                            InputProps={{
                                startAdornment: (
                                  <InputAdornment position="start">
                                    <SearchOutlinedIcon />
                                  </InputAdornment>
                                ),
                            }}
                            size="small"
                            fullWidth
                        />
                        <div style={{ display: 'flex' }}>
                            <Tooltip TransitionComponent={Fade} TransitionProps={{ timeout: 600 }} title={<h5 className="tootltipValue">
                                <Translate content="dashboard.trigger.truncate" />
                            </h5>} placement="bottom">
                                <LoadingButton icon="fa-solid fa-trash-can" className="cw-toolbar-button" onClick={preTruncateTriggersHandler}><Translate content="common.button.delete" /></LoadingButton>
                            </Tooltip>
                        </div>
                    </div>
                </Col>
            </Row>
            <DataTable
                columns={columns}
                rows={filteredTriggers} />
        </CardComponent>
    )
}

export default TriggersPage
