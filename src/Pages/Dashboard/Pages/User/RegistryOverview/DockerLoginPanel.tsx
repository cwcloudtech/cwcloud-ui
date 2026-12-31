import { useContext, useState } from 'react';
import { Button, Container, Row } from 'reactstrap';
import '../../../../../common.css';
import axios from '../../../../../utils/axios';
import { DockerLogin, dockerLoginCommand, dockerPushCommand, MASKED_PASSWORD } from '../../../../../utils/dockerLogin';
import GlobalContext from '../../../../../Context/GlobalContext';
import colors from '../../../../../Context/Colors';
import Translate from '../../../../../Components/Translate/Translate';
import LoadingButton from '../../../../../Components/LoadingButton/LoadingButton';

interface CommandProps {
    shown: string;
    copied: string;
}

function Command({ shown, copied }: CommandProps) {
    const { mode: _mode } = useContext(GlobalContext);
    const [done, setDone] = useState(false)

    const copy = () => {
        navigator.clipboard.writeText(copied)
        setDone(true)
        setTimeout(() => setDone(false), 1500)
    }

    return (
        <div style={{ display: 'flex', alignItems: 'center' }}>
            <code style={{ color: colors.smallTitle[_mode], overflowWrap: 'anywhere' }}>{shown}</code>
            <Button color="secondary" size="sm" onClick={copy} style={{ background: 'transparent', border: 'none', color: colors.smallTitle[_mode] }}>
                {done ? <Translate content="common.message.copied" /> : <i className="fa fa-copy" />}
            </Button>
        </div>
    )
}

function DockerLoginPanel({ url }: { url: string }) {
    const { mode: _mode } = useContext(GlobalContext);
    const [login, setLogin] = useState<DockerLogin | null>(null)
    const [loading, setLoading] = useState(false)

    const fetchLogin = () => {
        setLoading(true)
        axios.get(url)
            .then(res => setLogin(res.data))
            .catch(() => setLogin(null)) //? the message is already displayed
            .finally(() => setLoading(false))
    }

    return (
        <Row className="blocMargin">
            <h2 className="titleStyle" style={{ color: colors.mainText[_mode] }}><Translate content="dashboard.registryOverview.docker.title" /></h2>
            <Container style={{ backgroundColor: colors.secondBackground[_mode], border: '1px solid ' + colors.border[_mode], borderRadius: '7px', padding: '15px 30px' }} fluid>
                <h6 style={{ color: colors.mainText[_mode] }}><Translate content="dashboard.registryOverview.docker.description" /></h6>
                {login && <>
                    <Command shown={dockerLoginCommand(login, MASKED_PASSWORD)} copied={dockerLoginCommand(login)} />
                    <Command shown={dockerPushCommand(login)} copied={dockerPushCommand(login)} />
                    <h6 style={{ color: colors.smallTitle[_mode], marginTop: '10px' }}>
                        {login.expires_at
                            ? <><Translate content="dashboard.registryOverview.docker.expires" /> {new Date(login.expires_at).toLocaleString()}</>
                            : <Translate content="dashboard.registryOverview.docker.permanent" />}
                    </h6>
                </>}
                <LoadingButton icon="fa-brands fa-docker" loading={loading} onClick={fetchLogin} style={{ height: '40px', marginTop: '10px' }}>
                    <Translate content="dashboard.registryOverview.docker.show" />
                </LoadingButton>
            </Container>
        </Row>
    )
}

export default DockerLoginPanel
