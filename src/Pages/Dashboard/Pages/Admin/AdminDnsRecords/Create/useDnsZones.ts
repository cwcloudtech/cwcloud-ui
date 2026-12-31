import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import GlobalContext from "../../../../../../Context/GlobalContext";
import axiosInstance from "../../../../../../utils/axios";

const useDnsZones = () => {
  const [dns_zones, setDnsZones] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);
  const context = useContext(GlobalContext);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!context.selectedDnsProvider) {
      setLoading(!context.dnsProviders);
      return;
    }
    setLoading(true);
    axiosInstance
      .get(`/admin/dns/${context.selectedDnsProvider}/dns_zones`)
      .then((res) => {
        setDnsZones(res.data.dns_zones.map((zone: any,i: any) => ({
            name: zone,
            id: i+1
        })));
        setLoading(false);
      })
      .catch((error: any) => {
        navigate("/notfound");
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [context.selectedDnsProvider, context.dnsProviders]);

  return { dns_zones, loading };
};

export default useDnsZones;
