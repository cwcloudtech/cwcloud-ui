import { useContext, useState, useEffect } from 'react';
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import { Row, Col } from "reactstrap";
import classes from "./UsersPage.module.css";
import { Link, useNavigate } from "react-router-dom";
import { Accordion, AccordionDetails, AccordionSummary, TextField } from "@mui/material";
import axios from "../../../../../utils/axios";
import { isBlank } from "../../../../../utils/common";
import Tooltip from '@mui/material/Tooltip';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Fade from '@mui/material/Fade';
import Translate from '../../../../../Components/Translate/Translate';
import GlobalContext from '../../../../../Context/GlobalContext';
import ActionUser from './ActionUser/ActionUser';
import formateDate from '../../../../../utils/FormateDate';
import filteredListWithoutRemovedElement from "../../../../../utils/filter";
import updateList from "../../../../../utils/update";
import DataTable from '../../../../../Components/Table/DataTable';
import InputAdornment from '@mui/material/InputAdornment';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import UserAnalytics from '../../../../../Components/Charts/UserAnalytics';
import type { GridColDef } from "@mui/x-data-grid";

interface UsersPageProps {
  containerStyles?: any;
}

function UsersPage(props: UsersPageProps) {
    const context = useContext(GlobalContext);
    const [users, setUsers] = useState<any[]>([])
    const [filtredUsers, setFiltredUsers] = useState<any[]>([]);
    const navigate = useNavigate()
    const columns: GridColDef[] = [
        { field: 'id', headerName: context.counterpart("dashboard.usersPage.table.id"), width: 90, renderCell: (params) => (<Link to={`/user/${params.id}`}>{params.id}</Link>) },
        { field: 'email', headerName: context.counterpart("dashboard.usersPage.table.email"), width: 230 },
        { field: 'is_admin', headerName: context.counterpart("dashboard.usersPage.table.adminAccess"), width: 180, renderCell: (params) => (params.row.is_admin ? <i className={["fa-solid fa-check", classes.iconStyle].join(' ')}></i> : <i className={["fa-solid fa-xmark", classes.iconStyle].join(' ')}></i>) },
        { field: 'confirmed', headerName: context.counterpart("dashboard.usersPage.table.confirmation"), width: 180, renderCell: (params) => (params.row.confirmed ? <i className={["fa-solid fa-check", classes.iconStyle].join(' ')}></i> : <i className={["fa-solid fa-xmark", classes.iconStyle].join(' ')} ></i>) },
        { field: 'block', headerName: context.counterpart("dashboard.usersPage.table.block"), width: 180, renderCell: (params) => (params.row.enabled_features.block ? <i className={["fa-solid fa-check", classes.iconStyle].join(' ')}></i> : <i className={["fa-solid fa-xmark", classes.iconStyle].join(' ')} ></i>) },
        { field: 'created_at', headerName: context.counterpart("dashboard.usersPage.table.created"), width: 180, renderCell: (params) => (formateDate(params.row.created_at)) },
        {
            field: 'actions', headerName: context.counterpart("dashboard.usersPage.table.actions"), width: 160, renderCell: (params) => {
                const userIndex = users.findIndex(u => u.id === params.id)
                return (<ActionUser
                    user={users[userIndex]}
                    deleteUser={(user_id) => deleteUserHandler(user_id)}
                    updateUser={(updatedUser) => updateUserHandler(updatedUser)} />)
            }
        }
    ];

    useEffect(() => {
        context.setIsGlobal(true)
        axios.get("/admin/user/all")
            .then(res => {
                setUsers(res.data.result)
                setFiltredUsers(res.data.result)
            })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const updateUserHandler = (updatedUser: any) => {
        setUsers(updateList(users, updatedUser))
        setFiltredUsers(updateList(filtredUsers, updatedUser))
    }

    const deleteUserHandler = (userId: any) => {
        setUsers(filteredListWithoutRemovedElement(userId, users))
        setFiltredUsers(filteredListWithoutRemovedElement(userId, filtredUsers))
    }

    const filterUsers = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const searchQuery = e.target.value.trim() 
        if (isBlank(searchQuery)) {
            setFiltredUsers(users)
        } else {
            var filtredUsers = users.filter(user => user.email.includes(searchQuery))
            setFiltredUsers(filtredUsers)
        }
    }

    return (
        <CardComponent
            containerStyles={props.containerStyles}
            title={`${context.counterpart('dashboard.usersPage.title')} (${filtredUsers.length})`}
        >
            <Accordion style={{marginBottom: '40px'}}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Translate content="dashboard.usersPage.statistics" />
                </AccordionSummary>
                <AccordionDetails>
                     <UserAnalytics users={users} />
                </AccordionDetails>
            </Accordion>
            <Row>
                <Col>
                    <div style={{ paddingBottom: "20px"  }} className="envCreation">
                        <TextField
                            onChange={(e) => filterUsers(e) }
                            label={context.counterpart('dashboard.addProject.inputs.email.title')}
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
                        <Tooltip TransitionComponent={Fade} TransitionProps={{ timeout: 600 }} title={<h5 className="tootltipValue">
                            <Translate content="dashboard.usersPage.addUser" />
                        </h5>} placement="bottom">
                            <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={() => navigate("/users/add")}><Translate content="common.button.add" /></LoadingButton>
                        </Tooltip>
                    </div>
                </Col>
            </Row>
            <DataTable
                columns={columns}
                rows={filtredUsers} />
        </CardComponent>
    )
}

export default UsersPage