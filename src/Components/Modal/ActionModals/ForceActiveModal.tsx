import { Modal, ModalHeader, ModalBody, ModalFooter } from "reactstrap";
import Translate from "../../Translate/Translate";
import LoadingButton from "../../LoadingButton/LoadingButton";

interface ForceActiveModalProps {
  isOpen: boolean;
  toggle: () => void;
  onConfirm: () => void;
  name: any;
  loading: boolean;
}

// The API only changes the status in the database: the server isn't checked.
const ForceActiveModal = ({ isOpen, toggle, onConfirm, name, loading }: ForceActiveModalProps) => (
  <Modal centered isOpen={isOpen} toggle={toggle}>
    <ModalHeader toggle={toggle}>
      <Translate content="dashboard.instancesPage.forceActive.title" />
    </ModalHeader>
    <ModalBody>
      <p>
        <Translate content="dashboard.instancesPage.forceActive.message" />{" "}
        <strong>{name}</strong> ?
      </p>
      <p style={{ marginBottom: 0, fontSize: "14px" }}>
        <Translate content="dashboard.instancesPage.forceActive.databaseOnly" />
      </p>
    </ModalBody>
    <ModalFooter>
      <LoadingButton icon="fa-solid fa-check" loading={loading} onClick={onConfirm} style={{ width: "100%" }}>
        <Translate content="dashboard.instancesPage.forceActive.button" />
      </LoadingButton>
    </ModalFooter>
  </Modal>
);

export default ForceActiveModal;
