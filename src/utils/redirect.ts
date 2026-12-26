import { useNavigate } from 'react-router-dom'

const useRedirect = (target: string, waitTime: number) => {
    const navigate = useNavigate()
    setTimeout(() => {
        navigate(target)
    }, waitTime)
}

export default useRedirect;
