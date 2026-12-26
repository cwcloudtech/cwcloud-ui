import { Autocomplete } from "@mui/material";
import Translate from "../Translate/Translate";
import { Form, FormFeedback, FormGroup, FormText } from "reactstrap";

interface SuggestionsAutoCompleteProps {
  id: string;
  onChange: (event: any, newValue: any) => void;
  options: any[];
  renderInput: (params: any) => React.ReactNode;
  feedbackMessage?: string;
  hint?: string;
  length?: number;
  value?: string;
  defaultValue?: any;
}

const SuggestionsAutoComplete = ({ id, onChange, options, renderInput, feedbackMessage, hint, length, value, defaultValue }: SuggestionsAutoCompleteProps) => {
    return (
        <Form onSubmit={(e) => e.preventDefault()}>
            <FormGroup>
                <Autocomplete
                    defaultValue={ defaultValue ? defaultValue : ""}
                    value={value ? value : ""}
                    disablePortal
                    id={id}
                    onChange={onChange}
                    freeSolo
                    options={options}
                    renderInput={renderInput}
                />
                <FormFeedback>
                    <Translate content={feedbackMessage} />
                </FormFeedback>
                <FormText>
                    <Translate content={hint} />
                </FormText>
            </FormGroup>
        </Form>
    );
}

export default SuggestionsAutoComplete;