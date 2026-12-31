import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Spinner } from "reactstrap";
import AuthLayout from "../../../Components/AuthLayout/AuthLayout";
import Translate from "../../../Components/Translate/Translate";
import { QRCodeCanvas } from 'qrcode.react';
import LoadingSpinner from "../../../Components/LoadingSpinner/LoadingSpinner";
import { toast } from "react-toastify";
import axios from "../../../utils/axios";
import GlobalContext from "../../../Context/GlobalContext";
import { docsPage } from "../../../utils/docs";
function SetMultiFactor() {
    const [errorMessage, setErrorMessage] = useState<string | null>(null)
    const [loadingSubmit, setLoadingSubmit] = useState(false)
    const context = useContext(GlobalContext)
    const [verificationCode, setVerificationCode] = useState('')
    const [otpCode, setOtpCode] = useState<any>(null)
    const [otpUri, setOtpUri] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        axios.get('/mfa/register/2fa')
            .then(res => {
                setOtpUri(res.data.auth_uri)
                setOtpCode(res.data.otp_code)
                setLoading(false)

            })
    }, [])
    const enabledMultiFactorHandler = () => {
        setLoadingSubmit(true)
        axios.patch('/mfa/register/2fa', { code: verificationCode, otp_code: otpCode })
            .then(res => {
                setLoadingSubmit(false)
                context.setUserAuthMethods([...context.UserAuthMethods, res.data.method])
                toast.success(context.counterpart('setup2fa.success'))

                navigate('/dashboard')

            })
            .catch((err: any) => {
                setLoadingSubmit(false)
                if (err.response.status === 400)
                    setErrorMessage(context.counterpart('setup2fa.error'))
            })
    }

    const getOtpCodeFormatted = () => {
        let formattedOtpCode = ""
        for (let i = 0; i < 32; i += 4) {
            formattedOtpCode += otpCode.substring(i, i + 4) + ' '
        }
        return formattedOtpCode
    }

    if (loading) return <AuthLayout><LoadingSpinner disableBackgroundColor containerHeight="300px" /></AuthLayout>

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
            <p className="cw-auth-subtitle">
                <Translate content="setup2fa.scan" />
            </p>
            <div className="cw-auth-qr">
                <QRCodeCanvas size={200} marginSize={2} value={`${otpUri}`} />
            </div>
            <p className="cw-auth-subtitle">
                <Translate content="setup2fa.cantScan" />{" "}
                <Translate content="setup2fa.addManualDescription" />
            </p>
            <p className="cw-auth-subtitle">
                <Translate content="setup2fa.account" />: <strong>CWCloud:{context.user!.email}</strong>
                <br />
                <Translate content="setup2fa.key" />: <strong>{getOtpCodeFormatted()}</strong>
            </p>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    enabledMultiFactorHandler();
                }}
            >
                <div className="cw-field">
                    <label className="cw-label" htmlFor="verification">
                        <Translate content="setup2fa.verificationCodePlacehold" />
                    </label>
                    <input
                        id="verification"
                        className={`cw-input ${errorMessage ? "cw-input-invalid" : ""}`}
                        type="text"
                        inputMode="numeric"
                        autoComplete="one-time-code"
                        value={verificationCode}
                        onFocus={() => setErrorMessage(null)}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        required
                    />
                    {errorMessage && <div className="cw-input-hint">{errorMessage}</div>}
                </div>
                <button className="cw-button" type="submit" disabled={loadingSubmit}>
                    {loadingSubmit ? <Spinner size="sm" /> : <i className="fa-solid fa-right-to-bracket" />}
                    <Translate content="common.button.verifyCode" />
                </button>
            </form>
        </AuthLayout>
    )
}

export default SetMultiFactor
