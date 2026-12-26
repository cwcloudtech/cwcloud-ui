import { useContext, useState, useEffect } from 'react';
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import axios from '../../../../../utils/axios';
import GlobalContext from '../../../../../Context/GlobalContext';
import colors from '../../../../../Context/Colors';
import { Col, Container, Modal, ModalBody, ModalHeader, Row } from 'reactstrap';
// import classes from './Credentials.module.css';
import '../../../../../common.css';
import DataTable from '../../../../../Components/Table/DataTable';
import { toast } from 'react-toastify';
import CustomDeleteIcon from '../../../../../Components/CustomIcon/CustomDeleteIcon';
import DeleteModal from '../../../../../Components/Modal/DeleteModal';
import formateDate from '../../../../../utils/FormateDate';
import filteredListWithoutRemovedElement, { filterByName } from "../../../../../utils/filter";
import AddApiKeyModal from './AddApiKeyModal/AddApiKeyModal';
import GeneratedApiKeyModal from './GeneratedApiKeyModal/GeneratedApiKeyModal';
import AddAccessModal from './AddAccessModal/AddAccessModal';
import Translate from "../../../../../Components/Translate/Translate";
import Tooltip from '@mui/material/Tooltip';
import { InputAdornment, Stack, TextField } from '@mui/material';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import Fade from '@mui/material/Fade';
import CardComponent from '../../../../../Components/Cards/CardComponent/CardComponent';
import CustomDownloadIcon from '../../../../../Components/CustomIcon/CustomDownloadIcon';
import CustomViewIcon from '../../../../../Components/CustomIcon/CustomViewIcon';
import CustomCopyIcon from '../../../../../Components/CustomIcon/CustomCopyIcon';
import type { GridColDef } from "@mui/x-data-grid";
import type { ApiObject } from "../../../../../types";

function Credentials() {
    const _mode = useContext(GlobalContext).mode;
    const [showAddApiKeyModal, setShowAddApiKeyModal] = useState(false)
    const [showAddAccessModal, setShowAddAccessModal] = useState(false)
    const [showConfirmDeleteApiKeyModal, setShowConfirmDeleteApiKeyModal] = useState(false)
    const [showConfirmDeleteAccessModal, setShowConfirmDeleteAccessModal] = useState(false)
    const [selectedAccessId, setSelectedAccessId] = useState<any>(null)
    const [showGeneratedApiKeyModal, setShowGeneratedApiKeyModal] = useState(false)
    const [selectedApiKey, setSelectedApiKey] = useState<any>(null)
    const [loadingDeletion, setLoadingDeletion] = useState(false)
    const [apiKeys, setApiKeys] = useState<any[]>([])
    const [loadingSubmit, setLoadingSubmit] = useState(false)
    const [createdApiKey, setCreatedApiKey] = useState<ApiObject>({})
    const context = useContext(GlobalContext)
    const [userBuckets, setUserBuckets] = useState<any[]>([])
    const [userProjects, setUserProjects] = useState<any[]>([])
    const [userInstances, setUserInstances] = useState<any[]>([])
    const [userRegistries, setUserRegistries] = useState<any[]>([])
    const [loadingAddAccess, setLoadingAddAccess] = useState(false)
    const [accesses, setAccesses] = useState<any[]>([])
    const [showQrModal, setShowQrModal] = useState(false)
    const [loadingQr, setLoadingQr] = useState(false)
    const [qrImageUrl, setQrImageUrl] = useState('')
    const [search, setSearch] = useState('')

    useEffect(() => {
        context.setIsGlobal(true)
        axios.get('/api_keys')
            .then(res => {
                setApiKeys(res.data.api_keys)
            })

        axios.get('/access')
            .then(res => {
                setAccesses(res.data.access || [])
            })
        axios.get('/user/resources')
            .then(res => {
                setUserBuckets(res.data.buckets)
                setUserProjects(res.data.projects)
                setUserInstances(res.data.instances)
                setUserRegistries(res.data.registries)
            })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    useEffect(() => {
        return () => {
            if (qrImageUrl) {
                window.URL.revokeObjectURL(qrImageUrl)
            }
        }
    }, [qrImageUrl])

    const columns: GridColDef[] = [
        { field: 'id', headerName: 'ID', width: 250 },
        { field: 'name', headerName: 'Name', width: 200 },
        {
            field: 'actions', headerName: 'Actions', width: 250, renderCell: (params) => {
                return <>
                    <CustomDeleteIcon onClick={() => preDeleteApiKeyHandler(params.id)} />
                    <CustomDownloadIcon onClick={() => {
                        downloadConfigFileHandler(params.id)
                    } } />
                    <CustomViewIcon title={'View QR code'} onClick={() => {
                        viewQrCodeHandler(params.id)
                    }} />
                    <CustomCopyIcon title={context.counterpart('iam.apikey.message.copyValue')} onClick={() => {
                        copyApiKeyValueHandler(params.id)
                    }} />
                </>
            }
        },
        { field: 'created_at', headerName: 'Created At', width: 200, renderCell: (params) => formateDate(params.row.created_at) },

    ];

    const columnsAcceses: GridColDef[] = [
        { field: 'id', headerName: 'ID', width: 250 },
        { field: 'object_type', headerName: 'Object type', width: 200 },
        { field: 'user_id', headerName: 'User ID', width: 200 },
        {
            field: 'actions', headerName: 'Actions', width: 200, renderCell: (params) => {
                return <CustomDeleteIcon onClick={() => preDeleteAccessHandler(params.id)} />
            }
        },
        { field: 'created_at', headerName: 'Created At', width: 200, renderCell: (params) => formateDate(params.row.created_at) },

    ];

    const preDeleteApiKeyHandler = (apiKeyId: string | number) => {
        setSelectedApiKey(apiKeyId)
        setShowConfirmDeleteApiKeyModal(true)
    }

    const preDeleteAccessHandler = (accessId: string | number) => {
        setSelectedAccessId(accessId)
        setShowConfirmDeleteAccessModal(true)
    }

    const deleteApiKeyHandler = async () => {
        setLoadingDeletion(true)
        axios.delete(`/api_keys/${selectedApiKey}`)
            .then(res => {
                setApiKeys([...apiKeys.filter(pm => pm.id !== selectedApiKey)])
                setLoadingDeletion(false)
                toast.success("Api key successfully deleted")
                setShowConfirmDeleteApiKeyModal(false)
            })
            .catch((err: any) => {
                setLoadingDeletion(false)
            })
    }

    const generateApikeyHandler = async (name: string) => {
        setLoadingSubmit(true)
        axios.post('/api_keys', { name })
            .then(res => {
                setApiKeys([res.data, ...apiKeys])
                setCreatedApiKey(res.data)
                setLoadingSubmit(false)
                setShowAddApiKeyModal(false)
                setShowGeneratedApiKeyModal(true)
            })
    }

    const deleteAccessKeyHandler = () => {
        setLoadingDeletion(true)
        axios.delete(`/access/${selectedAccessId}`)
            .then(res => {
                setAccesses(filteredListWithoutRemovedElement(selectedAccessId, accesses))
                setLoadingDeletion(false)
                toast.success("Access successfully revoked")
                setShowConfirmDeleteAccessModal(false)
            })
            .catch(() => setLoadingDeletion(false))
    }

    const addAccessHandler = (access: any) => {
        setLoadingAddAccess(true)
        axios.post('/access', access)
            .then(res => {
                //? the access created by the API (the payload sent isn't a list)
                setAccesses(previous => [...(previous || []), res.data.access])
                setLoadingAddAccess(false)
                setShowAddAccessModal(false)
            })
            .catch(() => setLoadingAddAccess(false))
    }

    const downloadConfigFileHandler = (api_key_id: string | number) => {
        axios.get(`/config/${api_key_id}`)
            .then((response) => {
                const contentDisposition = response.headers['content-disposition'];
                const filenameMatch = contentDisposition && contentDisposition.match(/filename="(.*?)"/);
                const filename = filenameMatch ? filenameMatch[1] : 'config.txt';
                const url = window.URL.createObjectURL(new Blob([response.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', filename);
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(url);
                toast.success(context.counterpart('iam.apikey.message.successDownloadConfigFile'))
            }).catch((err: any) => {
                console.log(err)
            })
    }

    // Only the key's value (the X-Auth-Token), served by the API on demand: the
    // list never carries it.
    const copyApiKeyValueHandler = (api_key_id: string | number) => {
        if (!navigator.clipboard) return
        axios.get(`/api_keys/${api_key_id}/value`)
            .then((response) => navigator.clipboard.writeText(response.data.value))
            .then(() => toast.success(context.counterpart('iam.apikey.message.valueCopied')))
            .catch(() => {})
    }

    const closeQrModalHandler = () => {
        setShowQrModal(false)
        if (qrImageUrl) {
            window.URL.revokeObjectURL(qrImageUrl)
            setQrImageUrl('')
        }
    }

    const viewQrCodeHandler = (api_key_id: string | number) => {
        setLoadingQr(true)
        setShowQrModal(true)
        if (qrImageUrl) {
            window.URL.revokeObjectURL(qrImageUrl)
            setQrImageUrl('')
        }

        axios.get(`/config/${api_key_id}/qr`, { responseType: 'blob' })
            .then((response) => {
                const url = window.URL.createObjectURL(new Blob([response.data], { type: 'image/png' }))
                setQrImageUrl(url)
                setLoadingQr(false)
            })
            .catch(() => {
                setLoadingQr(false)
                setShowQrModal(false)
            })
    }

    return (
        <Container fluid style={{ padding: "0px 20px 20px 20px", }} >
            <DeleteModal resourceName={'api key'} isOpen={showConfirmDeleteApiKeyModal} toggle={() => setShowConfirmDeleteApiKeyModal(!showConfirmDeleteApiKeyModal)} onDelete={deleteApiKeyHandler} loading={loadingDeletion} />
            <DeleteModal resourceName={'access'} isOpen={showConfirmDeleteAccessModal} toggle={() => setShowConfirmDeleteAccessModal(!showConfirmDeleteAccessModal)} onDelete={deleteAccessKeyHandler} loading={loadingDeletion} />
            <AddApiKeyModal isOpen={showAddApiKeyModal} toggle={() => setShowAddApiKeyModal(!showAddApiKeyModal)} onSave={generateApikeyHandler} loading={loadingSubmit} />
            <AddAccessModal
                isOpen={showAddAccessModal}
                toggle={() => setShowAddAccessModal(!showAddAccessModal)}
                userBuckets={userBuckets}
                loading={loadingAddAccess}
                userRegistries={userRegistries}
                userProjects={userProjects}
                userInstances={userInstances}
                onSave={addAccessHandler} />
            <Modal centered isOpen={showQrModal} toggle={closeQrModalHandler}>
                <ModalHeader toggle={closeQrModalHandler}>API Key QR Code</ModalHeader>
                <ModalBody style={{ textAlign: 'center' }}>
                    {loadingQr && <p>Loading QR code...</p>}
                    {!loadingQr && qrImageUrl && (
                        <img src={qrImageUrl} alt="API key QR code" style={{ maxWidth: '100%', height: 'auto', margin: '0 auto' }} />
                    )}
                </ModalBody>
            </Modal>
            <GeneratedApiKeyModal isOpen={showGeneratedApiKeyModal} apiKey={createdApiKey} toggle={() => { setShowGeneratedApiKeyModal(!showGeneratedApiKeyModal); setCreatedApiKey({}); }} />
            <CardComponent>
                <h1 className="mainTitleText" style={{color: colors.mainText[_mode], marginBottom: "24px"}}>
                    <Translate content="iam.apikey.title" />
                </h1>
                <Stack direction="row" alignItems="center" justifyContent="flex-end" sx={{ paddingBottom: "20px", flexWrap: "wrap", rowGap: 1 }}>
                    <TextField
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      label={context.counterpart("iam.apikey.search")}
                      placeholder={context.counterpart("iam.apikey.searchPlaceholder")}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchOutlinedIcon />
                          </InputAdornment>
                        ),
                      }}
                      size="small"
                      sx={{ flexGrow: 1, minWidth: 200 }}
                    />
                    <Tooltip TransitionComponent={Fade} TransitionProps={{ timeout: 600 }} title={<p className="tootltipValue">
                        <Translate content="iam.apikey.generate" />
                    </p>} placement="left">
                        <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={() => setShowAddApiKeyModal(true)}><Translate content="common.button.add" /></LoadingButton>
                    </Tooltip>
                </Stack>
                <DataTable
                    columns={columns}
                    rows={filterByName(apiKeys, search)} />
            </CardComponent>
            <br />
            <CardComponent>
                <Row>
                    <Col md="11">
                        <h1 className="mainTitleText" style={{color: colors.mainText[_mode]}}>
                            <Translate content="iam.access.title" />
                        </h1>
                    </Col>
                    <Col className='text-end'>
                        <div style={{ paddingBottom: "20px"}}>
                            <Tooltip TransitionComponent={Fade} TransitionProps={{ timeout: 600 }} title={<p className="tootltipValue">
                                <Translate content="iam.access.generate" />
                            </p>} placement="left">
                                <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={() => setShowAddAccessModal(true)}><Translate content="common.button.add" /></LoadingButton>
                            </Tooltip>
                        </div>
                    </Col>
                </Row>
                <DataTable
                    columns={columnsAcceses}
                    rows={accesses} />
            </CardComponent>
        </Container>
    );
}

export default Credentials;