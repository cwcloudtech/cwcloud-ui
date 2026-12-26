import { useState, useContext } from 'react';
import EditIcon from '@mui/icons-material/Edit';
import UpdateUser from './UpdateUser/UpdateUser';
import axios from "../../../../../../utils/axios"
import { toast } from "react-toastify";
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import DeleteModal from '../../../../../../Components/Modal/DeleteModal';
import GlobalContext from '../../../../../../Context/GlobalContext';

interface ActionUserProps {
  user: any;
  updateUser: (updatedUser: any) => void;
  deleteUser: (user_id: any) => void;
  [prop: string]: any;
}

function ActionUser(props: ActionUserProps) {
    const [openEdit, setOpenEdit] = useState(false);
    const [loadingEmail, setLoadingEmail] = useState(false)
    const [loadingPassword, setLoadingPassword] = useState(false)
    const [loadingConfirm, setLoadingConfirm] = useState(false)
    const [loadingRole, setLoadingRole] = useState(false)
    const [loadingDelete2fa, setLoadingDelete2fa] = useState(false)
    const [userInfo, setUserInfo] = useState({ ...props.user, password: "" })
    const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false)
    const [loadingDeletion, setLoadingDeletion] = useState(false)
    const { counterpart } = useContext(GlobalContext)

    const onPreEditHandler = () => {
        setOpenEdit(true)
    }

    const onConfirmHandler = () => {
        setLoadingConfirm(true)
        axios.patch(`/admin/user/confirm/${props && props.user ? props.user.id : 'undefined'}`).then(response => {
            const updatedUser = { ...userInfo, confirmed: true }
            setUserInfo(updatedUser)
            props.updateUser(updatedUser)
            toast.success(counterpart('dashboard.userOverview.message.successUpdate'))
            setLoadingConfirm(false)
        }).catch((err: any) => {
            setLoadingConfirm(false)
        })
    }

    const onUpdateUserInfoHandler = () => {
        setLoadingEmail(true)
        axios.put(`/admin/user/${props && props.user ? props.user.id : 'undefined'}`, userInfo).then(response => {
            if (props) {
                props.updateUser(userInfo)
            }
            toast.success(counterpart('dashboard.userOverview.message.successUpdate'))
            setLoadingEmail(false)
        }).catch((err: any) => {
            setLoadingEmail(false)
        })
    }

    const onUpdateUserPasswordInfoHandler = () => {
        setLoadingPassword(true)
        axios.patch(`/admin/user/reset-password`, userInfo).then(response => {
            if (props) {
                props.updateUser(userInfo)
            }
            toast.success(counterpart('dashboard.userOverview.message.successUpdate'))
            setLoadingPassword(false)
        }).catch((err: any) => {
            setLoadingPassword(false)
        })
    }

    const onUpdateRoleHandler = () => {
        setLoadingRole(true)
        axios.put(`/admin/user/${props && props.user ? props.user.id : 'undefined'}`, userInfo).then(response => {
            const updatedUser = { ...userInfo, confirmed: true }
            setUserInfo(updatedUser)
            props.updateUser(updatedUser)
            toast.success(counterpart('dashboard.userOverview.message.successUpdate'))
            setLoadingRole(false)
        }).catch((err: any) => {
            setLoadingRole(false)
        })
    }
    const onPreDeleteHandler = () => {
        setShowConfirmDeleteModal(true)
    }
    const onDeleteHandler = () => {
        setLoadingDeletion(true)
        axios.delete(`/admin/user/${props && props.user ? props.user.id : 'undefined'}`).then(response => {
            props.deleteUser(props.user.id)
            toast.success(counterpart('dashboard.userOverview.message.successDelete'))
            setShowConfirmDeleteModal(false)
            setLoadingDeletion(false)
        }).catch((err: any) => {
            setShowConfirmDeleteModal(false)
            setLoadingDeletion(false)
        })
    }

    const onDelete2faHandler = () => {
        setLoadingDelete2fa(true)
        axios.delete(`/admin/user/2fa/${props && props.user ? props.user.id : 'undefined'}`).then(response => {
            const updatedUser = { ...userInfo, twoFactorEnabled: false }
            setUserInfo(updatedUser)
            props.updateUser(updatedUser)
            toast.success(counterpart('dashboard.userOverview.message.successUpdate'))
            setLoadingDelete2fa(false)
        }).catch((err: any) => {
            setLoadingDelete2fa(false)
        })
    }

    return (
        <div>
            <DeleteModal resourceName={'user'} isOpen={showConfirmDeleteModal} toggle={() => setShowConfirmDeleteModal(!showConfirmDeleteModal)} onDelete={onDeleteHandler} name={props && props.user ? props.user.email : 'undefined'} loading={loadingDeletion} />
            <DeleteModal resourceName={'user'} isOpen={showConfirmDeleteModal} toggle={() => setShowConfirmDeleteModal(!showConfirmDeleteModal)} onDelete={onDeleteHandler} name={props && props.user ? props.user.email : 'undefined'} loading={loadingDeletion} />
            <UpdateUser
                isOpen={openEdit}
                toggle={() => setOpenEdit(!openEdit)}
                user={userInfo} setUser={setUserInfo}
                onEditInfo={onUpdateUserInfoHandler}
                onEditPassword={onUpdateUserPasswordInfoHandler}
                onConfirm={onConfirmHandler}
                onUpdateRole={onUpdateRoleHandler}
                onDelete2fa={onDelete2faHandler}
                loadingEmail={loadingEmail}
                loadingPassword={loadingPassword}
                loadingConfirm={loadingConfirm}
                loadingRole={loadingRole}
                loadingDelete2fa={loadingDelete2fa}
            />
            <EditIcon style={{ marginRight: "20px" }} onClick={onPreEditHandler} 
            />
            <DeleteIcon className="deleteBtn" onClick={onPreDeleteHandler} 
            />
        </div>
    )
}

export default ActionUser
