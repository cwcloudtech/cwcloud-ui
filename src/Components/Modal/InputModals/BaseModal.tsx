import React, { useContext, useEffect, useState } from "react";
import Translate from "../../Translate/Translate";
import GlobalContext from "../../../Context/GlobalContext";
import colors from "../../../Context/Colors";
import TextField from '@mui/material/TextField';
import {
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Row,
    Col
} from "reactstrap";
import LoadingButton from "../../LoadingButton/LoadingButton";
import type { ApiObject } from "../../../types";

interface BaseModalProps {
  isOpen?: any;
  toggle?: (...args: any[]) => any;
  title?: any;
  onSave?: (...args: any[]) => any;
  inputs?: any;
  loading?: boolean;
  index?: any;
  variable?: any;
  validate?: any;
  zIndex?: any;
}

const BaseModal = ({
    isOpen,
    toggle,
    title,
    onSave,
    inputs,
    loading,
    index,
    variable
}: BaseModalProps) => {
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    const [values, setValues] = useState<ApiObject>({});

    useEffect(() => {
        if (isOpen) {
            if (typeof variable === 'object') {
                setValues(variable);
            } else {
                setValues({ value: variable });
            }
        }
    }, [isOpen, variable]);

    const handleInputChange = (key: any, value: string) => {
        setValues(prevValues => ({ ...prevValues, [key]: value }));
    };

    const handleSave = () => {
        onSave?.(index, ...Object.values(values));
        toggle?.();
    };

    return (
        <Modal centered isOpen={isOpen} toggle={toggle}>
            <ModalHeader toggle={toggle}>
                <div style={{ color: colors.title[_mode] }}>
                    <Translate content={title} />
                </div>
            </ModalHeader>
            <ModalBody>
                <Row>
                    <Col>
                        {inputs.map((input: any, idx: any) => (
                            <TextField
                                key={idx}
                                style={{ marginTop: '10px' }}
                                value={values[input.key] || ''}
                                onChange={(e) => handleInputChange(input.key, e.target.value)}
                                label={context.counterpart(input.label)}
                                fullWidth
                            />
                        ))}
                    </Col>
                </Row>
            </ModalBody>
            <ModalFooter style={{ display: "flex", justifyContent: "center" }}>
                <LoadingButton
                    loading={loading}
                    icon="fa-solid fa-floppy-disk"
                    onClick={handleSave}
                >
                    <Translate content="common.button.save" />
                </LoadingButton>
            </ModalFooter>
        </Modal>
    );
};

export default BaseModal;
