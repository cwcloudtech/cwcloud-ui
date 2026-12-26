import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from '../../../utils/axios';
import counterpart from '../../../utils/counterpart';

// The link mailed at signup: confirms (activates) the account then goes to the login.
// On an expired or invalid link (the error is toasted by axios), ask for a new one.
const Confirmation = () => {
    const { token } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        axios.post(`/user/confirm/${token}`)
            .then(() => {
                toast.success(counterpart('confirm.successMessage'))
                navigate('/', { replace: true })
            })
            .catch((error: any) => {
                const code = error?.response?.data?.i18n_code
                navigate(code === 'user_already_confirmed' ? '/' : '/confirm', { replace: true })
            })
    }, [token, navigate]);

    return <div></div>;
};

export default Confirmation
