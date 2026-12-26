import { useContext, useState, useRef, useEffect } from 'react';
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import { Row, Col } from "reactstrap";
// import classes from "./EnvironmentsPage.module.css";
import '../../../../../common.css';
import { TextField } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../../../../utils/axios";
import { isBlank } from "../../../../../utils/common";
import Tooltip from '@mui/material/Tooltip';
import Fade from '@mui/material/Fade';
import GlobalContext from '../../../../../Context/GlobalContext';
import CustomDeleteIcon from '../../../../../Components/CustomIcon/CustomDeleteIcon';
import Translate from '../../../../../Components/Translate/Translate';
import formateDate from '../../../../../utils/FormateDate';
import filteredListWithoutRemovedElement from "../../../../../utils/filter";
import DataTable from '../../../../../Components/Table/DataTable';
import DeleteModal from '../../../../../Components/Modal/DeleteModal';
import DuplicateEnvironmentModal from '../../../../../Components/Modal/DuplicateEnvironmentModal';
import CustomCopyIcon from '../../../../../Components/CustomIcon/CustomCopyIcon';
import { toast } from 'react-toastify';
import InputAdornment from '@mui/material/InputAdornment';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import type { GridColDef } from "@mui/x-data-grid";

interface EnvironmentsPageProps {
  containerStyles?: any;
}

function EnvironmentsPage(props: EnvironmentsPageProps) {
    const context = useContext(GlobalContext);
    const { counterpart } = useContext(GlobalContext);
    const [environments, setEnvironments] = useState<any[]>([])
    const [filtredEnvironments, setFiltredEnvironments] = useState<any[]>([])
    const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false)
    const [loadingDeleteEnv, setLoadingDeleteEnv] = useState(false)
    const [selectedEnvironment, setSeletedEnvironment] = useState<any>(null)
    const [loadingUpload, setLoadingUpload] = useState(false)
    const [duplicateTarget, setDuplicateTarget] = useState<any>(null)
    const uploadFileRef = useRef<HTMLInputElement>(null)
    const navigate = useNavigate()
    const columns: GridColDef[] = [
        { field: 'id', headerName: context.counterpart("dashboard.environmentsPage.table.id"), width: 100, renderCell: (params) => (<Link to={`/admin/environment/${params.id}`}>{params.id}</Link>) },
        { field: 'name', headerName: context.counterpart("dashboard.environmentsPage.table.name"), width: 200 },
        { field: 'path', headerName: context.counterpart("dashboard.environmentsPage.table.path"), width: 200 },
        { field: 'private', headerName: context.counterpart("dashboard.environmentsPage.table.private"), width: 200, renderCell: (params) => (params.row.is_private ? 'yes' : 'no') },
        { field: 'created_at', headerName: context.counterpart("dashboard.environmentsPage.table.created"), width: 200, renderCell: (params) => (formateDate(params.row.created_at)) },
        {
            field: 'actions', headerName: context.counterpart("dashboard.environmentsPage.table.actions"), width: 200, renderCell: (params) => {
                const onClick = (e: any) => {
                    e.stopPropagation();
                    preDeleteEnvironmentHandler(params.id)
                };
                const onDuplicate = (e: any) => {
                    e.stopPropagation();
                    setDuplicateTarget(params.row)
                };
                return (<>
                    <CustomCopyIcon title={counterpart('dashboard.environmentsPage.duplicate.action')} onClick={onDuplicate} />
                    <CustomDeleteIcon onClick={onClick} />
                </>)
            }
        }
    ];

    useEffect(() => {
        context.setIsGlobal(true)
        axios.get("/admin/environment/all")
            .then(res => {
                setEnvironments(res.data)
                setFiltredEnvironments(res.data)
            })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showConfirmDeleteModal, loadingUpload])

    const preDeleteEnvironmentHandler = (environmentId: string | number) => {
        const envIndex = environments.findIndex(e => e.id === environmentId)
        setSeletedEnvironment(environments[envIndex])
        setShowConfirmDeleteModal(true)
    }

    const deleteEnvironmentHandler = (environmentId: any[]) => {
        setLoadingDeleteEnv(true)
        axios.delete(`/admin/environment/${selectedEnvironment.id}`)
            .then(res => {
                toast.success(counterpart('dashboard.environmentOverview.message.successDelete'))
                setEnvironments(filteredListWithoutRemovedElement(environmentId, environments))
                setFiltredEnvironments(filteredListWithoutRemovedElement(environmentId, filtredEnvironments))
                setLoadingDeleteEnv(false)
                setShowConfirmDeleteModal(false)
            })
            .catch((err: any) => {
                setLoadingDeleteEnv(false)
            })
    }

    const uploadEnvironmentHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files![0]) {
            setLoadingUpload(true)
            const fd = new FormData()
            fd.append('env', e.target.files![0])
            axios.post('/admin/environment/import', fd)
                .then(res => {
                    setEnvironments([...environments, res.data])
                    toast.success(`successfully import environment ${res.data.name}`)
                    setLoadingUpload(false)
                })
                .catch((err: any) => {
                    setLoadingUpload(false)
                })
        }
    }

    const filterEnvironments = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const searchQuery = e.target.value.trim() 
        if (isBlank(searchQuery)) {
            setFiltredEnvironments(environments)
        } else {
            var filtredEnvironments = environments.filter(environment => environment.name.includes(searchQuery))
            setFiltredEnvironments(filtredEnvironments)
        }
    }

    return (
        <CardComponent
            containerStyles={props.containerStyles}
            title={context.counterpart('dashboard.environmentsPage.title')}
        >
            <DuplicateEnvironmentModal
                open={duplicateTarget !== null}
                environment={duplicateTarget}
                onClose={() => setDuplicateTarget(null)}
                onDuplicated={(env) => {
                    setDuplicateTarget(null)
                    setEnvironments([...environments, env])
                    setFiltredEnvironments([...filtredEnvironments, env])
                }} />
            <DeleteModal resourceName={'environment'} isOpen={showConfirmDeleteModal} toggle={() => setShowConfirmDeleteModal(!showConfirmDeleteModal)} onDelete={deleteEnvironmentHandler} name={selectedEnvironment?.name} loading={loadingDeleteEnv} />
            <Row>
                <Col>
                    <div style={{ paddingBottom: "20px"  }} className="envCreation">
                        <TextField
                            style={{ marginRight: "5px" }}
                            onChange={(e) => filterEnvironments(e) }
                            label={context.counterpart('dashboard.addEnvironement.inputs.name.placeholder')}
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
                            <input accept='application/json`' type="file" style={{ display: 'none' }} onChange={uploadEnvironmentHandler} ref={uploadFileRef} />
                            <Tooltip TransitionComponent={Fade} TransitionProps={{ timeout: 600 }} title={<h5 className="tootltipValue">
                                <Translate content="dashboard.environmentsPage.importEnvironment" />
                                </h5>} placement="bottom">
                                    <LoadingButton icon="fa-solid fa-file-import" className="cw-toolbar-button" onClick={() => uploadFileRef.current!.click()}><Translate content="common.button.import" /></LoadingButton>
                            </Tooltip>
                            <Tooltip TransitionComponent={Fade} TransitionProps={{ timeout: 600 }} title={<h5 className="tootltipValue">
                                <Translate content="dashboard.environmentsPage.addEnvironment" />
                            </h5>} placement="bottom">
                                <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={() => navigate("/admin/environment/add")}><Translate content="common.button.add" /></LoadingButton>
                            </Tooltip>
                        </div>

                    </div>
                </Col>
            </Row>
            <DataTable
                columns={columns}
                rows={filtredEnvironments} />
        </CardComponent>
    )
}

export default EnvironmentsPage