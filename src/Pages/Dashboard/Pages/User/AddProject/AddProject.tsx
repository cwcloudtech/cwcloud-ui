import { useContext, useEffect, useState } from "react";
import { Col, Collapse, Form, FormFeedback, FormGroup, FormText, Input, Label, Row } from "reactstrap";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
// import classes from "./AddProject.module.css";
import { Box, TextField } from "@mui/material";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Translate from '../../../../../Components/Translate/Translate';
import { Container } from 'reactstrap';
import type { InputType } from 'reactstrap/types/lib/Input';
import SimpleDropdown from "../../../../../Components/Dropdown/SimpleDropdown";
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import colors from "../../../../../Context/Colors";
import GlobalContext from "../../../../../Context/GlobalContext";
import '../../../../../common.css';
import axios from "../../../../../utils/axios";
import SuggestionsAutoComplete from "../../../../../Components/SuggestionsAutoComplete/SuggestionsAutoComplete";
import type { ApiObject } from "../../../../../types";

const s3Fields = [
    { name: "endpoint", placeholder: "https://s3.fr-par.scw.cloud" },
    { name: "region", placeholder: "us-east-1" },
    { name: "bucket", required: true },
    { name: "folder" },
    { name: "access_key", required: true },
    { name: "secret_key", required: true, type: "password" },
]

interface AddProjectProps {
  containerStyles?: any;
}

function AddProject(props: AddProjectProps) {
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    const location = useLocation()
    const currentPath = location.pathname
    const is_admin = currentPath === "/admin/projects/create"
    const nextPath = is_admin ? "/admin/projects" : "/projects"
    const [type, setType] = useState("")
    const [project, setProject] = useState<ApiObject>({type})
    const [projectType, setProjectType] = useState<string[]>([])
    const [disabled, setdisabled] = useState(false)
    const [loading, setLoading] = useState(false)
    const [users, setUsers] = useState<any[]>([])
    const [storage, setStorage] = useState<ApiObject>({ type: "inherited" })
    const [missingStorage, setMissingStorage] = useState(false)
    const [isOpenOptions, setIsOpenOptions] = useState(false)
    const navigate = useNavigate()

  useEffect(() => {
        context.setIsGlobal(false)
        axios.get("/admin/user/all")
            .then(res => {
                setUsers(res.data.result)
            })
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [context.region.name])

    useEffect(() => {
        const types: any[] = []
        if (context.user?.enabled_features?.daasapi){
            types.push("vm")
        }
        if (context.user?.enabled_features?.k8sapi){
            types.push("k8s")
        }
        setProjectType(types)
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const isScion = project.repository_type === "scion"

    const addProjectHandler = () => {
        const withBucket = isScion && storage.type === "s3"
        if (withBucket && s3Fields.some(f => f.required && !storage[f.name]?.trim())) {
            setMissingStorage(true)
            return
        }
        const scion_storage = !isScion || storage.type === "inherited" ? undefined : withBucket ? storage : { type: storage.type }
        setLoading(true)
        setdisabled(!project?.name)
        var api_url = is_admin ? "/admin/project" : "/project"
        axios.post(api_url, { ...project, scion_storage })
            .then(response => {
                setLoading(false)
                toast.success(context.counterpart('dashboard.addProject.message.successAdd'))
                navigate(nextPath)
            }).catch((err: any) => {
                setLoading(false)
            })

    }
    return (
        <Container style={{ padding: "0" }}>
            <Row>
                <Col>
                    <div className="goBack">
                        <NavLink to={nextPath} className="link fs-6">
                            <i className="fa-solid fa-arrow-left iconStyle"></i>
                            <Translate content="dashboard.addProject.back" />
                        </NavLink>
                    </div>

                </Col>
            </Row>
            <Row style={{ marginTop: "20px", marginBottom: "20px" }}>
                <Col className="borderCol" style={{boxShadow: "0 3px " + colors.bottomShaddow[_mode]}}>
                    <h5 className="textTitle" style={{color: colors.title[_mode]}}>
                        <Translate content="dashboard.addProject.mainTitle" />
                    </h5>
                </Col>
            </Row>
            <Row>
                <Col>
                    <CardComponent
                        containerStyles={props.containerStyles}
                        title={context.counterpart('dashboard.addProject.inputs.name.title')} >
                        <Form>
                            <FormGroup>
                                <Input className="blackableInput" placeholder={context.counterpart('dashboard.addProject.inputs.name.placeholder')} onChange={(e) => setProject({ ...project, name: e.target.value })} invalid={disabled} />
                                <FormFeedback>
                                    <Translate content="common.message.thisFieldIsRequired" />
                                </FormFeedback>
                                <FormText>
                                    <Translate content="dashboard.addProject.inputs.name.subtitle" />
                                </FormText>
                            </FormGroup>
                        </Form>
                    </CardComponent>
                </Col>
            </Row>
            <Row>
                <Col>
                    <CardComponent 
                        containerStyles={props.containerStyles}
                        title={context.counterpart('dashboard.addProject.inputs.type.title')} 
                        >
                        <Box style={{
                            display: 'flex',
                            flexDirection: 'column',
                            width: 'fit-content',
                        }}>
                            <SimpleDropdown
                                items={projectType}
                                selectedItem={type}
                                onChange={(e: any) => {
                                    setType(e.target.value)
                                    setProject({ ...project, type: e.target.value })
                                }}
                            />
                            <FormText>
                                <Translate content="dashboard.addProject.inputs.type.subtitle" />
                            </FormText>
                        </Box>
                    </CardComponent>
                    <CardComponent
                        containerStyles={props.containerStyles}
                        title={context.counterpart('dashboard.addProject.inputs.repositoryType.title')}
                        >
                        <Box style={{
                            display: 'flex',
                            flexDirection: 'column',
                        }}>
                            <Box>
                                <SimpleDropdown
                                    items={["git", "scion"]}
                                    selectedItem={project.repository_type || "git"}
                                    onChange={(e: any) => setProject({ ...project, repository_type: e.target.value === "git" ? undefined : e.target.value })}
                                />
                            </Box>
                            <FormText>
                                <Translate content="dashboard.addProject.inputs.repositoryType.subtitle" />
                            </FormText>
                        </Box>
                    </CardComponent>
                    {
                        isScion && (
                            <CardComponent
                                containerStyles={props.containerStyles}
                                title={context.counterpart('dashboard.addProject.inputs.scionStorage.title')}
                                subtitle={context.counterpart('dashboard.addProject.inputs.scionStorage.subtitle')}
                                >
                                <Form autoComplete="off" onSubmit={(e) => e.preventDefault()}>
                                    {["inherited", "disk", "s3"].map(kind => (
                                        <FormGroup check key={kind}>
                                            <Input
                                                type="radio"
                                                name="scion-storage"
                                                id={`scion-storage-${kind}`}
                                                checked={storage.type === kind}
                                                onChange={() => setStorage(s => ({ ...s, type: kind }))}
                                            />
                                            <Label check for={`scion-storage-${kind}`} style={{ color: colors.title[_mode] }}>
                                                <Translate content={`dashboard.addProject.inputs.scionStorage.${kind}`} />
                                            </Label>
                                        </FormGroup>
                                    ))}
                                    {storage.type === "s3" && s3Fields.map(field => (
                                        <FormGroup key={field.name} style={{ marginTop: "15px" }}>
                                            <Label for={`scion-storage-${field.name}`}>
                                                <Translate content={`dashboard.addProject.inputs.scionStorage.${field.name}`} />
                                            </Label>
                                            <Input
                                                className="blackableInput"
                                                id={`scion-storage-${field.name}`}
                                                type={(field.type || "text") as InputType}
                                                autoComplete={field.type ? "new-password" : "off"}
                                                placeholder={field.placeholder}
                                                value={storage[field.name] || ""}
                                                onChange={(e) => setStorage(s => ({ ...s, [field.name]: e.target.value }))}
                                                invalid={missingStorage && field.required && !storage[field.name]?.trim()}
                                            />
                                            <FormFeedback>
                                                <Translate content="common.message.thisFieldIsRequired" />
                                            </FormFeedback>
                                        </FormGroup>
                                    ))}
                                </Form>
                            </CardComponent>
                        )
                    }
                    {
                        is_admin && (
                            <CardComponent
                                containerStyles={props.containerStyles}
                                title={context.counterpart(
                                "dashboard.addProject.inputs.email.title"
                                )}
                                subtitle={context.counterpart(
                                "dashboard.addProject.inputs.email.subtitle"
                                )}
                            >
                                <Form>
                                <SuggestionsAutoComplete
                                    id="combo-box-email"
                                    onChange={(event, newValue) => {
                                        setProject({ ...project, email: newValue });
                                    }}
                                    options={users.map((u) => u.email)}
                                    renderInput={(params) => (
                                    <TextField
                                        onChange={(e) =>
                                            setProject({ ...project, email: e.target.value })
                                        }
                                        {...params}
                                        label={context.counterpart(
                                        "dashboard.addProject.inputs.email.placeholder"
                                        )}
                                    />
                                    )}
                                    feedbackMessage="common.message.thisFieldIsRequired"
                                    hint="dashboard.addProject.inputs.email.feedback"
                                />
                                </Form>
                            </CardComponent>
                        )
                    }
                </Col>
            </Row>
            <Row>
                <Col>
                    <CardComponent
                        containerStyles={props.containerStyles}
                        title={context.counterpart('dashboard.addProject.inputs.showOptions.title')}
                        subtitle={context.counterpart('dashboard.addProject.inputs.showOptions.subtitle')}>
                        <LoadingButton
                            variant="contained"
                            icon={isOpenOptions ? "fa-solid fa-minus" : "fa-solid fa-plus"}
                            style={{ textTransform: 'none', backgroundColor: '#0A60AF' }}
                            onClick={() => setIsOpenOptions(!isOpenOptions)}>
                            <Translate content="common.button.showOptions" />
                        </LoadingButton>
                    </CardComponent>
                </Col>
            </Row>
            <Row>
                <Col>
                    <Collapse isOpen={isOpenOptions} toggle={() => setIsOpenOptions(!isOpenOptions)}>
                        <CardComponent
                            containerStyles={props.containerStyles}
                            title={context.counterpart('dashboard.addProject.inputs.gitlabHost.title')}
                            subtitle={context.counterpart('dashboard.addProject.inputs.gitlabHost.subtitle')}>
                            <Form>
                                <FormGroup>
                                    <Input className="blackableInput"placeholder={context.counterpart('dashboard.addProject.inputs.gitlabHost.placeholder')} onChange={(e) => setProject({ ...project, host: e.target.value })} />
                                </FormGroup>
                            </Form>
                        </CardComponent>
                        <CardComponent
                            containerStyles={props.containerStyles}
                            title={context.counterpart('dashboard.addProject.inputs.accessToken.title')}
                            subtitle={context.counterpart('dashboard.addProject.inputs.accessToken.subtitle')}>
                            <Form>
                                <FormGroup>
                                    <Input className="blackableInput"placeholder={context.counterpart('dashboard.addProject.inputs.accessToken.placeholder')} onChange={(e) => setProject({ ...project, token: e.target.value })} />
                                </FormGroup>
                            </Form>
                        </CardComponent>
                        <CardComponent
                            containerStyles={props.containerStyles}
                            title={context.counterpart('dashboard.addProject.inputs.gitUsername.title')}
                            subtitle={context.counterpart('dashboard.addProject.inputs.gitUsername.subtitle')}>
                            <Form>
                                <FormGroup>
                                    <Input className="blackableInput"placeholder={context.counterpart('dashboard.addProject.inputs.gitUsername.placeholder')} onChange={(e) => setProject({ ...project, git_username: e.target.value })} />
                                </FormGroup>
                            </Form>
                        </CardComponent>
                        <CardComponent
                            containerStyles={props.containerStyles}
                            title={context.counterpart('dashboard.addProject.inputs.namespace.title')}
                            subtitle={context.counterpart('dashboard.addProject.inputs.namespace.subtitle')}>
                            <Form>
                                <FormGroup>
                                    <Input className="blackableInput"placeholder={context.counterpart('dashboard.addProject.inputs.namespace.placeholder')} onChange={(e) => setProject({ ...project, namespace: e.target.value })} />
                                </FormGroup>
                            </Form>
                        </CardComponent>
                    </Collapse>
                </Col>
            </Row>
            <Row style={{ marginTop: '20px', marginBottom: '20px' }}>
                <Col style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <LoadingButton loading={loading} icon={"fa-solid fa-floppy-disk"} onClick={addProjectHandler}>
                        <Translate content="common.button.create" />
                    </LoadingButton>
                </Col>
            </Row>
        </Container>
    )
}

export default AddProject;
