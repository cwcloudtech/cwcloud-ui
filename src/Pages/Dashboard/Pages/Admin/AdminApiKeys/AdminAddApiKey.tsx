import React, { useContext, useEffect, useState } from "react";
import { Stack, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "../../../../../utils/axios";
import GlobalContext from "../../../../../Context/GlobalContext";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import SuggestionsAutoComplete from "../../../../../Components/SuggestionsAutoComplete/SuggestionsAutoComplete";
import GeneratedApiKeyModal from "../../User/Credentials/GeneratedApiKeyModal/GeneratedApiKeyModal";

interface AdminAddApiKeyProps {
  containerStyles?: any;
}

// An admin creates an API key for another user (like a project): the key pair is
// shown once, to hand over to that user.
function AdminAddApiKey(props: AdminAddApiKeyProps) {
  const context = useContext(GlobalContext);
  const navigate = useNavigate();
  const [users, setUsers] = useState<any[]>([]);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState<any>(null);
  const t = (key: string) => context.counterpart(`dashboard.adminApiKeys.${key}`);

  useEffect(() => {
    context.setIsGlobal(true);
    axios
      .get("/admin/user/all")
      .then((res) => setUsers(res.data.result || []))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const canSave = email.trim() && name.trim() && !loading;

  const save = () => {
    setLoading(true);
    axios
      .post("/admin/api_keys", { email: email.trim(), name: name.trim() })
      .then((res) => setCreated(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  return (
    <CardComponent containerStyles={props.containerStyles} title={t("add")} subtitle={t("addSubtitle")}>
      <GeneratedApiKeyModal isOpen={!!created} apiKey={created || {}} toggle={() => navigate("/admin/api-keys")} />
      <Stack spacing={2} sx={{ maxWidth: 520, paddingTop: 1 }}>
        <SuggestionsAutoComplete
          id="combo-box-email"
          value={email}
          onChange={(event, newValue) => setEmail(newValue || "")}
          options={users.map((u) => u.email)}
          renderInput={(params) => <TextField {...params} required label={t("user")} onChange={(e) => setEmail(e.target.value)} />}
          feedbackMessage="common.message.thisFieldIsRequired"
          hint="dashboard.adminApiKeys.userHint"
        />
        <TextField id="api-key-name" label={t("name")} value={name} inputProps={{ maxLength: 200 }} onChange={(e) => setName(e.target.value)} required fullWidth />
        <div>
          <LoadingButton icon="fa-solid fa-key" variant="outlined" loading={loading} disabled={!canSave} onClick={save}>
            {context.counterpart("common.button.create")}
          </LoadingButton>
        </div>
      </Stack>
    </CardComponent>
  );
}

export default AdminAddApiKey;
