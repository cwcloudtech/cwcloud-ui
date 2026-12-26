import React, { useContext, useEffect, useState } from "react";
import { Chip, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, MenuItem, Stack, TextField, Tooltip } from "@mui/material";
import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "../../../../../utils/axios";
import GlobalContext from "../../../../../Context/GlobalContext";
import colors from "../../../../../Context/Colors";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import DataTable from "../../../../../Components/Table/DataTable";
import CustomCopyIcon from "../../../../../Components/CustomIcon/CustomCopyIcon";
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import { formatDateTime } from "../../../../../utils/FormateDate";
import { copyText, flagOf, isAdminLinked, locationOf } from "./ips";
import type { ApiObject } from "../../../../../types";
import type { GridColDef } from "@mui/x-data-grid";

interface BanIpDialogProps {
  open: boolean;
  ip: any;
  onClose: () => void;
  onBanned: (updated: any) => void;
}

// Ban dialog: an ip typed by hand (an ip never seen can be banned too) or the row's one.
export function BanIpDialog({ open, ip, onClose, onBanned }: BanIpDialogProps) {
  const context = useContext(GlobalContext);
  const t = (key: string) => context.counterpart(`dashboard.adminIps.${key}`);
  const [value, setValue] = useState(ip || "");
  const [reason, setReason] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValue(ip || "");
    setReason("");
  }, [ip, open]);

  const submit = () => {
    setLoading(true);
    axios
      .put(`/admin/ips/${encodeURIComponent(value.trim())}`, { action: "ban", reason })
      .then((res) => {
        toast.success(t("banned"));
        onBanned && onBanned(res.data);
        onClose();
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{t("banTitle")}</DialogTitle>
      <DialogContent>
        <TextField fullWidth margin="dense" label={t("ip")} value={value} disabled={!!ip} onChange={(e) => setValue(e.target.value)} />
        <TextField fullWidth margin="dense" multiline minRows={2} label={t("reason")} value={reason} inputProps={{ maxLength: 500 }} onChange={(e) => setReason(e.target.value)} />
      </DialogContent>
      <DialogActions>
        <LoadingButton className="cw-toolbar-button" variant="outlined" onClick={onClose}>{context.counterpart("common.button.cancel")}</LoadingButton>
        <LoadingButton icon="fa-solid fa-ban" loading={loading} disabled={!value.trim()} onClick={submit}>{t("ban")}</LoadingButton>
      </DialogActions>
    </Dialog>
  );
}

interface IpActionsProps {
  row: any;
  onChange: (...args: any[]) => any;
  onBan: (...args: any[]) => any;
}

// The ban/unban + geo + audit actions of one ip row (also used on the user page).
export function IpActions({ row, onChange, onBan }: IpActionsProps) {
  const context = useContext(GlobalContext);
  const navigate = useNavigate();
  const t = (key: string) => context.counterpart(`dashboard.adminIps.${key}`);
  const adminLinked = isAdminLinked(row);

  const unban = () =>
    axios
      .put(`/admin/ips/${encodeURIComponent(row.ip)}`, { action: "unban" })
      .then((res) => {
        toast.success(t("unbanned"));
        onChange && onChange(res.data);
      })
      .catch(() => {});

  const refreshGeo = () =>
    axios
      .post(`/admin/ips/${encodeURIComponent(row.ip)}/geo`)
      .then((res) => onChange && onChange(res.data))
      .catch(() => {});

  return (
    <>
      {row.banned ? (
        <Tooltip title={t("unban")}>
          <IconButton size="small" onClick={unban}><i className="fa-solid fa-unlock" style={{ fontSize: "15px", color: colors.blue[context.mode] }}></i></IconButton>
        </Tooltip>
      ) : (
        <Tooltip title={adminLinked ? t("adminLinked") : t("ban")}>
          <span>
            <IconButton size="small" disabled={adminLinked} onClick={() => onBan(row)}><i className="fa-solid fa-ban" style={{ fontSize: "15px", color: adminLinked ? "gray" : "#d9534f" }}></i></IconButton>
          </span>
        </Tooltip>
      )}
      <Tooltip title={t("refreshGeo")}>
        <IconButton size="small" onClick={refreshGeo}><i className="fa-solid fa-location-dot" style={{ fontSize: "15px", color: colors.blue[context.mode] }}></i></IconButton>
      </Tooltip>
      <Tooltip title={t("auditTrail")}>
        <IconButton size="small" onClick={() => navigate(`/admin/audit?ip=${encodeURIComponent(row.ip)}`)}><i className="fa-solid fa-list-check" style={{ fontSize: "15px", color: colors.blue[context.mode] }}></i></IconButton>
      </Tooltip>
    </>
  );
}

interface StatusChipProps {
  row: any;
}

function StatusChip({ row }: StatusChipProps) {
  const context = useContext(GlobalContext);
  const t = (key: string) => context.counterpart(`dashboard.adminIps.${key}`);
  if (!row.banned) {
    return <Chip size="small" label={t("allowed")} color="success" variant="outlined" />;
  }
  const ban = row.ban || {};
  const details = [ban.reason, ban.by, formatDateTime(ban.at)].filter(Boolean).join(" · ");
  return (
    <Tooltip title={details || t("banned")}>
      <Chip size="small" label={t("bannedStatus")} color="error" />
    </Tooltip>
  );
}

export function ipColumns(context: any, { onChange, onBan, showUsers = true }: any) {
  const t = (key: string) => context.counterpart(`dashboard.adminIps.${key}`);
  const columns: GridColDef[] = [
    {
      field: "ip",
      headerName: t("ip"),
      width: 170,
      renderCell: (params) => (
        <>
          <CustomCopyIcon title={t("copy")} onClick={() => copyText(params.row.ip, context.counterpart("dashboard.adminIps.copied"))} />
          <span style={{ marginLeft: "4px" }}>{params.row.ip}</span>
        </>
      ),
    },
    {
      field: "geo",
      headerName: t("location"),
      width: 200,
      sortable: false,
      renderCell: (params) => {
        const geo = params.row.geo || {};
        const location = locationOf(geo);
        const details = [geo.org || geo.isp, geo.asn, geo.timezone, geo.source].filter(Boolean).join(" · ");
        const title = location ? (
          <>
            <div>{location}</div>
            {details && <div>{details}</div>}
          </>
        ) : (
          details || t("noGeo")
        );
        return (
          <Tooltip title={title}>
            <span style={{ display: "block", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {flagOf(geo.countryCode)} {location || "-"}
            </span>
          </Tooltip>
        );
      },
    },
    { field: "org", headerName: t("org"), width: 160, sortable: false, valueGetter: (params) => (params.row.geo && (params.row.geo.org || params.row.geo.isp)) || "-" },
  ];
  if (showUsers) {
    columns.push({
      field: "users",
      headerName: t("users"),
      width: 220,
      sortable: false,
      renderCell: (params) => (
        <Tooltip title={(params.row.users || []).map((u: any) => `${u.email} (${u.count})`).join(", ")}>
          <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
            {(params.row.users || []).length === 0 ? t("anonymous") : (params.row.users || []).map((u: any, i: any) => (
              <span key={u.id}>
                {i > 0 && ", "}
                <NavLink to={`/user/${u.id}`}>{u.email}</NavLink>
                {u.is_admin && <i className="fa-solid fa-user-shield" title="admin" style={{ marginLeft: "3px", fontSize: "11px" }}></i>}
              </span>
            ))}
          </span>
        </Tooltip>
      ),
    });
  } else {
    columns.push({ field: "count", headerName: t("days"), width: 90, valueGetter: (params) => params.row.count });
  }
  columns.push(
    { field: "first_seen", headerName: t("firstSeen"), width: 140, renderCell: (params) => formatDateTime(params.row.first_seen) },
    { field: "last_seen", headerName: t("lastSeen"), width: 140, renderCell: (params) => formatDateTime(params.row.last_seen) },
    { field: "banned", headerName: t("status"), width: 100, renderCell: (params) => <StatusChip row={params.row} /> },
    { field: "actions", headerName: context.counterpart("dashboard.table.actions"), width: 120, sortable: false, renderCell: (params) => <IpActions row={params.row} onChange={onChange} onBan={onBan} /> }
  );
  return columns;
}

interface StatCardProps {
  label: string;
  value: any;
  icon: string;
}

function StatCard({ label, value, icon }: StatCardProps) {
  const context = useContext(GlobalContext);
  return (
    <Grid item xs={6} md={3}>
      <div style={{ backgroundColor: colors.secondBackground[context.mode], borderRadius: "5px", padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "12px", color: colors.secondText[context.mode] }}>{label}</div>
          <div style={{ fontSize: "22px", fontWeight: 600, color: colors.mainText[context.mode] }}>{value ?? "-"}</div>
        </div>
        <i className={icon} style={{ fontSize: "26px", color: colors.blue[context.mode] }}></i>
      </div>
    </Grid>
  );
}

interface AdminIpsProps {
  containerStyles?: any;
}

// Every IP seen by the API: geolocation, the users behind it, ban/unban.
function AdminIps(props: AdminIpsProps) {
  const context = useContext(GlobalContext);
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("user_id");
  const t = (key: string) => context.counterpart(`dashboard.adminIps.${key}`);
  const [rows, setRows] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<ApiObject>({});
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [query, setQuery] = useState(searchParams.get("search") || "");
  const [banned, setBanned] = useState("all");
  const [banTarget, setBanTarget] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchStats = () => axios.get("/admin/ips/stats").then((res) => setStats(res.data)).catch(() => {});

  const fetchIps = () => {
    const params: ApiObject = { page, limit: pageSize };
    if (query) params.search = query;
    if (banned !== "all") params.banned = banned === "banned";
    if (userId) params.user_id = userId;
    setLoading(true);
    axios
      .get("/admin/ips", { params })
      .then((res) => {
        setRows(res.data.results || []);
        setTotal(res.data.total || 0);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    context.setIsGlobal(true);
    fetchStats();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchIps();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, pageSize, query, banned, userId]);

  //? debounce the search box
  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(0);
      setQuery(search.trim());
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const updateRow = (updated: any) => {
    if (updated && updated.ip) {
      setRows((current) => current.map((r) => (r.ip === updated.ip ? { ...r, ...updated } : r)));
    }
    fetchStats();
  };

  const onBanned = (updated: any) => {
    if (rows.some((r) => r.ip === updated.ip)) {
      updateRow(updated);
    } else {
      fetchIps();
      fetchStats();
    }
  };

  return (
    <CardComponent containerStyles={props.containerStyles} title={t("title")} subtitle={t("subtitle")}>
      <BanIpDialog open={banTarget !== null} ip={banTarget && banTarget.ip} onClose={() => setBanTarget(null)} onBanned={onBanned} />
      <Grid container spacing={2} sx={{ marginBottom: "10px" }}>
        <StatCard label={t("stats.total")} value={stats.total} icon="fa-solid fa-network-wired" />
        <StatCard label={t("stats.banned")} value={stats.banned} icon="fa-solid fa-ban" />
        <StatCard label={t("stats.seenToday")} value={stats.seen_today} icon="fa-solid fa-eye" />
        <StatCard label={t("stats.newToday")} value={stats.new_today} icon="fa-solid fa-plus" />
      </Grid>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} sx={{ paddingBottom: "10px" }}>
        <TextField size="small" sx={{ flex: 1 }} label={t("search")} placeholder={t("searchPlaceholder")} value={search} onChange={(e) => setSearch(e.target.value)} />
        <TextField size="small" select sx={{ minWidth: 170 }} label={t("status")} value={banned} onChange={(e) => { setPage(0); setBanned(e.target.value); }}>
          <MenuItem value="all">{t("filter.all")}</MenuItem>
          <MenuItem value="banned">{t("filter.banned")}</MenuItem>
          <MenuItem value="allowed">{t("filter.allowed")}</MenuItem>
        </TextField>
        <LoadingButton icon="fa-solid fa-ban" className="cw-toolbar-button" onClick={() => setBanTarget({})}>{t("banAnIp")}</LoadingButton>
      </Stack>
      {userId && (
        <div style={{ marginBottom: "8px", color: colors.secondText[context.mode] }}>
          {t("filteredByUser")} <NavLink to={`/user/${userId}`}>#{userId}</NavLink> · <NavLink to="/admin/ips">{t("clearFilter")}</NavLink>
        </div>
      )}
      <DataTable
        icon="fa-solid fa-network-wired"
        emptyMessage={loading ? "..." : t("empty")}
        noCreate
        columns={ipColumns(context, { onChange: updateRow, onBan: setBanTarget })}
        rows={rows}
        getRowId={(row: any) => row.ip}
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

export default AdminIps;
