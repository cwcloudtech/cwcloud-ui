import React, { useContext, useEffect, useState } from "react";
import { InputAdornment, Stack, TextField, Tooltip } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../../../../utils/axios";
import GlobalContext from "../../../../../Context/GlobalContext";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import DataTable from "../../../../../Components/Table/DataTable";
import DeleteModal from "../../../../../Components/Modal/DeleteModal";
import CustomDeleteIcon from "../../../../../Components/CustomIcon/CustomDeleteIcon";
import CustomCopyIcon from "../../../../../Components/CustomIcon/CustomCopyIcon";
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import Translate from "../../../../../Components/Translate/Translate";
import formateDate from "../../../../../utils/FormateDate";
import { filterByName } from "../../../../../utils/filter";
import type { GridColDef } from "@mui/x-data-grid";

interface AdminApiKeysProps {
  containerStyles?: any;
}

// Every user's API keys, for the admins (never their secret: the copy button
// fetches the value on demand).
function AdminApiKeys(props: AdminApiKeysProps) {
  const context = useContext(GlobalContext);
  const navigate = useNavigate();
  const [apiKeys, setApiKeys] = useState<any[]>([]);
  const [toDelete, setToDelete] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const t = (key: string, params?: any) => context.counterpart(`dashboard.adminApiKeys.${key}`, params);

  const fetchApiKeys = () =>
    axios
      .get("/admin/api_keys")
      .then((res) => setApiKeys(res.data.api_keys || []))
      .catch(() => {});

  useEffect(() => {
    context.setIsGlobal(true);
    fetchApiKeys();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const copyValue = (id: any) => {
    if (!navigator.clipboard) return;
    axios
      .get(`/admin/api_keys/${id}/value`)
      .then((res) => navigator.clipboard.writeText(res.data.value))
      .then(() => toast.success(context.counterpart("iam.apikey.message.valueCopied")))
      .catch(() => {});
  };

  const remove = () => {
    setDeleting(true);
    axios
      .delete(`/admin/api_keys/${toDelete.id}`)
      .then(() => {
        toast.success(t("deleted"));
        setToDelete(null);
        fetchApiKeys();
      })
      .catch(() => {})
      .finally(() => setDeleting(false));
  };

  const columns: GridColDef[] = [
    { field: "id", headerName: "ID", width: 80 },
    { field: "name", headerName: t("name"), width: 200 },
    { field: "email", headerName: t("user"), width: 260 },
    { field: "created_at", headerName: t("createdAt"), width: 150, renderCell: (params) => formateDate(params.row.created_at) },
    {
      field: "actions",
      headerName: context.counterpart("dashboard.table.actions"),
      width: 110,
      renderCell: (params) => (
        <>
          <CustomCopyIcon title={context.counterpart("iam.apikey.message.copyValue")} onClick={() => copyValue(params.row.id)} />
          <CustomDeleteIcon onClick={() => setToDelete(params.row)} />
        </>
      ),
    },
  ];

  return (
    <CardComponent containerStyles={props.containerStyles} title={t("title")}>
      <DeleteModal resourceName={t("resource")} isOpen={!!toDelete} toggle={() => setToDelete(null)} onDelete={remove} name={toDelete?.name} loading={deleting} />
      <Stack direction="row" alignItems="center" justifyContent="flex-end" sx={{ paddingBottom: "20px", flexWrap: "wrap", rowGap: 1 }}>
        <TextField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          label={context.counterpart("iam.apikey.search")}
          placeholder={context.counterpart("iam.apikey.searchPlaceholder")}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlinedIcon />
              </InputAdornment>
            ),
          }}
          size="small"
          sx={{ flexGrow: 1, minWidth: 200 }}
        />
        <Tooltip title={t("add")} placement="bottom">
          <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={() => navigate("/admin/api-keys/create")}>
            <Translate content="common.button.add" />
          </LoadingButton>
        </Tooltip>
      </Stack>
      <DataTable
        icon="fa-solid fa-key"
        emptyMessage={t("empty")}
        createMessage={t("add")}
        createUrl="/admin/api-keys/create"
        columns={columns}
        rows={filterByName(apiKeys, search)}
      />
    </CardComponent>
  );
}

export default AdminApiKeys;
