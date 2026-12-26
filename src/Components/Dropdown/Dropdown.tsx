import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";

interface DropdownComponentProps {
  inputLabelId?: string;
  name?: string;
  selectLabelId?: string;
  selectId?: string;
  selectedItem?: string;
  onChange?: (e: any) => void;
  input?: React.ReactElement;
  items?: { id: string; name: string; }[];
  fullWidth?: any;
}

const DropdownComponent = ({ inputLabelId, name, selectLabelId, selectId, selectedItem, onChange, input, items, fullWidth }: DropdownComponentProps) => {
    return (
        <FormControl sx={{ m: 1, width: fullWidth ? '100%' : 300 }}>
            <InputLabel id={inputLabelId}>{name}</InputLabel>
            <Select
                labelId={selectLabelId}
                id={selectId}
                value={selectedItem || 'none'}
                onChange={onChange}
                input={input}
            >
                {items!.map(item => (
                    <MenuItem
                        key={item.id}
                        value={item.id}
                    >
                        {item.name}
                    </MenuItem>
                ))}
            </Select>
        </FormControl>
    );
}

export default DropdownComponent;