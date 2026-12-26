import React, { useContext, useEffect, useState } from "react";
import { Chip, Stack, TextField, Tooltip } from "@mui/material";
import { NavLink, useSearchParams } from "react-router-dom";
import axios from "../../../../../utils/axios";
import GlobalContext from "../../../../../Context/GlobalContext";
import colors from "../../../../../Context/Colors";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import DataTable from "../../../../../Components/Table/DataTable";
import CustomCopyIcon from "../../../../../Components/CustomIcon/CustomCopyIcon";
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import { formatDateTime } from "../../../../../utils/FormateDate";
import { copyText } from "../AdminIps/ips";
import type { GridColDef } from "@mui/x-data-grid";
import type { ApiObject } from "../../../../../types";

const statusColor = (status: any) => {
  if (!status) return "default";
  if (status >= 500) return "error";
  if (status >= 400) return "warning";
  return "success";
};

interface AdminAuditProps {
  containerStyles?: any;
}

// The audit trail: every write request (who, what, from where) and the ip events.
function AdminAudit(props: AdminAuditProps) {
  const context = useContext(GlobalContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const t = (key: string) => context.counterpart(`dashboard.adminAudit.${key}`);
  const initial = {
    search: searchParams.get("search") || "",
    action: searchParams.get("action") || "",
    ip: searchParams.get("ip") || "",
    date_from: searchParams.get("date_from") || "",
    date_to: searchParams.get("date_to") || "",
  };
  const userId = searchParams.get("user_id");
  const [filters, setFilters] = useState(initial);
  const [applied, setApplied] = useState(initial);
  const [rows, setRows] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    context.setIsGlobal(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const params: ApiObject = { page, limit: pageSize };
    Object.entries(applied).forEach(([key, value]) => {
      if (value && value.trim()) params[key] = value.trim();
    });
    if (userId) params.user_id = userId;
    setLoading(true);
    axios
      .get("/admin/audit", { params })
      .then((res) => {
        setRows(res.data.results || []);
        setTotal(res.data.total || 0);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [page, pageSize, applied, userId]);

  //? debounce the text filters
  useEffect(() => {
    const timer = setTimeout(() => {
      if (JSON.stringify(filters) !== JSON.stringify(applied)) {
        setPage(0);
        setApplied(filters);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [filters, applied]);

  const setFilter = (key: string) => (e: any) => setFilters((current) => ({ ...current, [key]: e.target.value }));

  const reset = () => {
    const empty = { search: "", action: "", ip: "", date_from: "", date_to: "" };
    setFilters(empty);
    setApplied(empty);
    setPage(0);
    setSearchParams({});
  };

  const columns: GridColDef[] = [
    { field: "created_at", headerName: t("date"), width: 150, renderCell: (params) => formatDateTime(params.row.created_at) },
    {
      field: "email",
      headerName: t("user"),
      width: 230,
      renderCell: (params) => (params.row.user_id ? <NavLink to={`/user/${params.row.user_id}`}>{params.row.email || `#${params.row.user_id}`}</NavLink> : <span style={{ color: colors.secondText[context.mode] }}>{params.row.email || t("anonymous")}</span>),
    },
    { field: "action", headerName: t("action"), width: 300, renderCell: (params) => <Tooltip title={params.row.data.path || params.row.action}><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{params.row.action}</span></Tooltip> },
    { field: "status", headerName: t("status"), width: 90, sortable: false, renderCell: (params) => (params.row.data.status ? <Chip size="small" variant="outlined" color={statusColor(params.row.data.status)} label={params.row.data.status} /> : "-") },
    { field: "ip", headerName: t("ip"), width: 170, sortable: false, renderCell: (params) => (params.row.data.ip ? <NavLink to={`/admin/ips?search=${encodeURIComponent(params.row.data.ip)}`}>{params.row.data.ip}</NavLink> : "-") },
    {
      field: "details",
      headerName: t("details"),
      width: 260,
      sortable: false,
      renderCell: (params) => {
        const { reason, geo, duration_ms: duration } = params.row.data;
        const text = [reason, geo && [geo.city, geo.country].filter(Boolean).join(", "), duration !== undefined && duration !== null ? `${duration} ms` : null].filter(Boolean).join(" · ");
        return (
          <Tooltip title={<pre style={{ margin: 0, fontSize: "11px" }}>{JSON.stringify(params.row.data, null, 2)}</pre>}>
            <span>{text || "-"}</span>
          </Tooltip>
        );
      },
    },
    {
      field: "cid",
      headerName: "CID",
      width: 80,
      sortable: false,
      renderCell: (params) => (params.row.data.cid ? <CustomCopyIcon title={params.row.data.cid} onClick={() => copyText(params.row.data.cid, t("copied"))} /> : "-"),
    },
  ];

  return (
    <CardComponent containerStyles={props.containerStyles} title={t("title")} subtitle={t("subtitle")}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} useFlexGap flexWrap="wrap" alignItems={{ md: "center" }} sx={{ paddingBottom: "10px", "& .cw-toolbar-button": { marginLeft: "0 !important" } }}>
        <TextField size="small" sx={{ flex: { md: "2 1 160px" } }} label={t("search")} placeholder={t("searchPlaceholder")} value={filters.search} onChange={setFilter("search")} />
        <TextField size="small" sx={{ flex: { md: "1 1 120px" } }} label={t("action")} placeholder="ip.ban, DELETE..." value={filters.action} onChange={setFilter("action")} />
        <TextField size="small" sx={{ flex: { md: "1 1 120px" } }} label={t("ip")} value={filters.ip} onChange={setFilter("ip")} />
        <TextField size="small" type="date" label={t("from")} InputLabelProps={{ shrink: true }} value={filters.date_from} onChange={setFilter("date_from")} />
        <TextField size="small" type="date" label={t("to")} InputLabelProps={{ shrink: true }} value={filters.date_to} onChange={setFilter("date_to")} />
        <LoadingButton icon="fa-solid fa-rotate-left" className="cw-toolbar-button" variant="outlined" onClick={reset}>{t("reset")}</LoadingButton>
      </Stack>
      {userId && (
        <div style={{ marginBottom: "8px", color: colors.secondText[context.mode] }}>
          {t("filteredByUser")} <NavLink to={`/user/${userId}`}>#{userId}</NavLink> · <NavLink to="/admin/audit">{t("clearFilter")}</NavLink>
        </div>
      )}
      <DataTable
        icon="fa-solid fa-list-check"
        emptyMessage={loading ? "..." : t("empty")}
        noCreate
        columns={columns}
        rows={rows}
        paginationMode="server"
        rowCount={total}
        page={page}
        pageSize={pageSize}
        onPageChange={({ page: p, pageSize: s }: any) => {
          if (s !== pageSize) {
            setPageSize(s);
            setPage(0);
          } else {
            setPage(p);
          }
        }}
      />
    </CardComponent>
  );
}

export default AdminAudit;
