import { useContext, useEffect, useState } from "react";
import { Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import { toast } from "react-toastify";
import axios from "../../utils/axios";
import GlobalContext from "../../Context/GlobalContext";
import LoadingButton from "../LoadingButton/LoadingButton";
import {
    COPY_SUFFIX,
    buildDuplicatedEnvironment,
    decodeExportBlob,
    toImportFormData,
    validateDuplicate,
} from "../../utils/environmentDuplicate";

interface DuplicateEnvironmentModalProps {
  open: boolean;
  environment: any;
  onClose: () => void;
  onDuplicated: (env: any) => void;
}

// Duplicates an environment (vm or k8s) by exporting it, renaming it and
// importing it back: no dedicated API endpoint is needed.
function DuplicateEnvironmentModal({ open, environment, onClose, onDuplicated }: DuplicateEnvironmentModalProps) {
    const context = useContext(GlobalContext);
    const t = (key: string, params?: { name: any; }) => context.counterpart(`dashboard.environmentsPage.duplicate.${key}`, params);
    const [name, setName] = useState("");
    const [path, setPath] = useState("");
    const [existing, setExisting] = useState<any[]>([]);
    const [touched, setTouched] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!open || !environment) return;
        setName(`${environment.name || ""}${COPY_SUFFIX}`);
        setPath(`${environment.path || ""}${COPY_SUFFIX}`);
        setTouched(false);
        // Paths are unique across both types, so check against all environments.
        Promise.all(["vm", "k8s"].map((type) => axios.get(`/admin/environment/all?type=${type}`)))
            .then((responses) => setExisting(responses.flatMap((res) => res.data || [])))
            .catch(() => setExisting([]));
    }, [open, environment]);

    const error = validateDuplicate(name, path, existing);

    const submit = () => {
        setTouched(true);
        if (error || !environment) return;
        setLoading(true);
        axios.get(`/admin/environment/${environment.id}/export`)
            .then((res) => {
                const duplicated = buildDuplicatedEnvironment(decodeExportBlob(res.data.blob), name, path);
                return axios.post("/admin/environment/import", toImportFormData(duplicated));
            })
            .then((res) => {
                toast.success(t("success", { name: res.data.name }));
                setLoading(false);
                onDuplicated && onDuplicated(res.data);
            })
            .catch(() => setLoading(false));
    };

    const showError = touched || error === "nameTaken" || error === "pathTaken";
    const nameError = showError && ["nameRequired", "nameTaken"].includes(error!);
    const pathError = showError && ["pathRequired", "pathTaken"].includes(error!);

    return (
        <Dialog open={!!open} onClose={loading ? undefined : onClose} fullWidth maxWidth="sm">
            <DialogTitle>{t("title", { name: environment?.name || "" })}</DialogTitle>
            <DialogContent>
                <TextField
                    fullWidth
                    margin="dense"
                    autoFocus
                    label={t("name")}
                    value={name}
                    error={nameError}
                    helperText={nameError ? t(`errors.${error}`) : " "}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    inputProps={{ maxLength: 100 }}
                />
                <TextField
                    fullWidth
                    margin="dense"
                    label={t("path")}
                    value={path}
                    error={pathError}
                    helperText={pathError ? t(`errors.${error}`) : " "}
                    onChange={(e) => setPath(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submit()}
                    inputProps={{ maxLength: 100 }}
                />
            </DialogContent>
            <DialogActions>
                <LoadingButton className="cw-toolbar-button" disabled={loading} onClick={onClose}>{context.counterpart("common.button.cancel")}</LoadingButton>
                <LoadingButton icon="fa-solid fa-clone" loading={loading} disabled={!!error} onClick={submit}>{t("submit")}</LoadingButton>
            </DialogActions>
        </Dialog>
    );
}

export default DuplicateEnvironmentModal;
