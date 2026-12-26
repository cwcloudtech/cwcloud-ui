import { Autocomplete, TextField } from "@mui/material";
import { useEffect, useState } from "react";
import { Modal, ModalHeader, ModalBody, ModalFooter, Row, Col } from "reactstrap";
import LoadingButton from "../../LoadingButton/LoadingButton";
import Translate from "../../Translate/Translate";

interface TransferModalProps {
  isOpen?: any;
  toggle?: (...args: any[]) => any;
  onSave?: (...args: any[]) => any;
  loading?: any;
  users?: any;
  title: string;
}

const TransferModal = ({ isOpen, toggle, onSave, loading, users, title }: TransferModalProps) => {
  const [userEmail, setUserEmail] = useState<any>("");

  useEffect(() => {
    if (!isOpen) setUserEmail("");
  }, [isOpen]);

  return (
    <Modal centered isOpen={isOpen} toggle={toggle}>
      <ModalHeader toggle={toggle}>
        <Translate content={title} />
      </ModalHeader>
      <ModalBody>
        <Row>
          <Col>
            <h5 style={{ fontSize: "14px" }}>
              <Translate content="common.fields.userEmail" />
            </h5>
          </Col>
        </Row>
        <Row>
          <Col>
            <Autocomplete
              disablePortal
              id="combo-box-email"
              onChange={(event, newValue) => setUserEmail(newValue)}
              freeSolo
              options={users.map((u: any) => u.email)}
              sx={{ width: "100%" }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Email"
                  onChange={(e) => setUserEmail(e.target.value)}
                />
              )}
            />
          </Col>
        </Row>
      </ModalBody>
      <ModalFooter>
        <LoadingButton icon="fa-solid fa-floppy-disk"
          loading={loading}
          onClick={() => onSave?.(userEmail)}
          style={{ width: "100%" }}
        >
          Save
        </LoadingButton>
      </ModalFooter>
    </Modal>
  );
};

export default TransferModal;
