import React, { useContext, useEffect, useState } from "react";
import { Stack } from "@mui/material";
import { NavLink } from "react-router-dom";
import axios from "../../../../../utils/axios";
import GlobalContext from "../../../../../Context/GlobalContext";
import colors from "../../../../../Context/Colors";
import DataTable from "../../../../../Components/Table/DataTable";
import { BanIpDialog, ipColumns } from "./AdminIps";

interface UserIpsProps {
  userId: string | undefined;
}

// The IPs a user was seen with, on the admin user page.
function UserIps({ userId }: UserIpsProps) {
  const context = useContext(GlobalContext);
  const t = (key: string) => context.counterpart(`dashboard.adminIps.${key}`);
  const [rows, setRows] = useState<any[]>([]);
  const [banTarget, setBanTarget] = useState<any>(null);

  const withCount = (row: any) => ({ ...row, count: ((row.users || []).find((u: any) => `${u.id}` === `${userId}`) || {}).count });

  const fetchIps = () =>
    axios
      .get("/admin/ips", { params: { user_id: userId, limit: 200 } })
      .then((res) => setRows((res.data.results || []).map(withCount)))
      .catch(() => {});

  useEffect(() => {
    if (userId) fetchIps();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const updateRow = (updated: any) => {
    if (updated && updated.ip) {
      setRows((current) => current.map((r) => (r.ip === updated.ip ? withCount({ ...r, ...updated }) : r)));
    }
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <BanIpDialog open={banTarget !== null} ip={banTarget && banTarget.ip} onClose={() => setBanTarget(null)} onBanned={updateRow} />
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <h5 style={{ color: colors.mainText[context.mode], margin: 0 }}>{t("userTitle")}</h5>
        <span>
          <NavLink to={`/admin/ips?user_id=${userId}`}>{t("seeAll")}</NavLink>
          {" · "}
          <NavLink to={`/admin/audit?user_id=${userId}`}>{t("auditTrail")}</NavLink>
        </span>
      </Stack>
      <DataTable
        icon="fa-solid fa-network-wired"
        emptyMessage={t("userEmpty")}
        noCreate
        columns={ipColumns(context, { onChange: updateRow, onBan: setBanTarget, showUsers: false })}
        rows={rows}
        getRowId={(row: any) => row.ip}
        pageSize={10}
      />
    </div>
  );
}

export default UserIps;
