import { useState, useContext, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Spinner } from "reactstrap";
import { FaUsb } from "react-icons/fa";
import AuthLayout from "../../../Components/AuthLayout/AuthLayout";
import Translate from "../../../Components/Translate/Translate";
import { toast } from "react-toastify";
import axios from "../../../utils/axios";
import GlobalContext from "../../../Context/GlobalContext";
import { docsPage } from "../../../utils/docs";
function SetSecurityKey() {
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const context = useContext(GlobalContext)
    const [otpCode, setOtpCode] = useState<string | null>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    const navigate = useNavigate()

    useEffect(() => {
        if (inputRef && inputRef.current) {

            inputRef.current.focus()
        }
    }, [inputRef])
    const inputChangeHandler = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            setLoading(true)
            enabledMultiFactorHandler()
        }
    }
    const enabledMultiFactorHandler = () => {
        axios.post('/mfa/register/u2f', { code: otpCode })
            .then(res => {
                setLoading(false)
                context.setUserAuthMethods([...context.UserAuthMethods, res.data.method])
                toast.success(context.counterpart('setup2fa.success'))
                navigate('/dashboard')
            })
            .catch((err: any) => {
                setLoading(false)
                if (err.response.status === 400)
                    setErrorMessage(context.counterpart('setup2fa.error'))
            })
    }

    return (
        <AuthLayout>
            <h1>
                <Translate content="setup2fa.title" />
            </h1>
            <p className="cw-auth-subtitle">
                <Translate content="setup2fa.instruction.part1" />{" "}
                <a href={docsPage('subscription/#2fa--mfa-multiple-factor-authentication')} target="_blank" rel="noreferrer">
                    <Translate content="setup2fa.instruction.part2" />
                </a>{" "}
                <Translate content="setup2fa.instruction.part3" />
            </p>
            <div className="cw-mfa-key">
                {loading
                    ? <Spinner className="cw-mfa-key-spinner" />
                    : <FaUsb className="cw-mfa-key-icon" aria-hidden="true" />}
                <span className="cw-mfa-key-label">
                    <Translate content="setup2fa.usbPress" />
                </span>
                {!loading && <input ref={inputRef}
                    className="cw-mfa-key-input"
                    aria-label="security key"
                    autoFocus={true}
                    onBlur={() => inputRef.current?.focus()}
                    onKeyDown={inputChangeHandler}
                    onChange={(e) => { setErrorMessage(null); setOtpCode(e.target.value) }} />}
            </div>
            {errorMessage && <div className="cw-input-hint cw-mfa-error">{errorMessage}</div>}
        </AuthLayout>
    )
}

export default SetSecurityKey
