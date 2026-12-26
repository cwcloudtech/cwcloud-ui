import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

export const ENV_INITAL_VALUE = {
    name: "",
    path: "",
    environment_template: ""
}

interface CustomTabPanelProps {
  children: React.ReactNode;
  value: number;
  index: number;
  [prop: string]: any;
}

export function CustomTabPanel(props: CustomTabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

export function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        "aria-controls": `simple-tabpanel-${index}`,
    };
}
