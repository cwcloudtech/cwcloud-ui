import { useState, useEffect } from "react";
import Translate from "../../../../../../Components/Translate/Translate";
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Row,
    Col,
    Input,
} from "reactstrap";
import LoadingButton from "../../../../../../Components/LoadingButton/LoadingButton";
interface AddApiKeyModalProps {
  isOpen?: any;
  toggle?: (...args: any[]) => any;
  loading?: any;
  onSave?: (...args: any[]) => any;
}

const AddApiKeyModal = (props: AddApiKeyModalProps) => {
    const [apiKeyName, setApiKeyName] = useState("")

    useEffect(() => {
        if (!props.isOpen)
            setApiKeyName("")
    }, [props.isOpen])
    return (
        <Modal centered isOpen={props.isOpen} toggle={props.toggle}>
            <ModalHeader toggle={props.toggle}>
                <Translate content="iam.apikey.generate" />
            </ModalHeader>
            <ModalBody>
                <Row>
                    <Col>
                        <h5 style={{ fontSize: '14px' }}>Name</h5>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Input onChange={(e) => setApiKeyName(e.target.value)} value={apiKeyName} />

                    </Col>
                </Row>
            </ModalBody>
            <ModalFooter>
                <LoadingButton icon="fa-solid fa-floppy-disk"
                    loading={props.loading}
                    onClick={() => props.onSave?.(apiKeyName)}
                    style={{ width: "100%" }}
                >
                    Save
                </LoadingButton>
            </ModalFooter>
        </Modal>
    );
};

export default AddApiKeyModal;
