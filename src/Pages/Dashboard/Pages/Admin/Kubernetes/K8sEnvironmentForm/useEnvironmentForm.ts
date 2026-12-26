import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import GlobalContext from "../../../../../../Context/GlobalContext";
import axiosInstance from "../../../../../../utils/axios";
import jsonList from "../../../../../../utils/jsonList";
import type { ApiObject } from "../../../../../../types";

const useEnvironmentForm = () => {
  const { envId } = useParams();
  const context = useContext(GlobalContext);
  const { counterpart } = context;
  const navigate = useNavigate();

  const [env, setEnv] = useState<ApiObject>({
    name: "",
    path: "",
    description: "",
    is_private: true,
    logo_url: "",
    charts: [],
    external_charts: [],
    environment_template: "",
    doc_template: "",
    args: [],
  });
  const [args, setArgs] = useState<any[]>([]);
  const [allObjects, setAllObjects] = useState<any[]>([]);
  const [selectedObjects, setSelectedObjects] = useState<any[]>([]);
  const [unselectedObjects, setUnselectedObjects] = useState<any[]>([]);
  const [isInvalid, setIsInvalid] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [loading, setLoading] = useState(false);
  const [externalRoles, setExternalRoles] = useState<any[]>([]);

  useEffect(() => {
    setLoading(true);
    if (envId) {
      initializeEdit();
      return;
    }
    initializeCreate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addEnv = () => {
    axiosInstance
      .post(`/admin/environment/kubernetes`, env)
      .then((res) => {
        navigate(`/kubernetes/environments`);
        toast.success(
          counterpart("dashboard.k8sEnvironments.form.createSuccess")
        );
      })
      .catch((err: any) => {
        const errorMessage = err.response?.data?.message || 
          counterpart("dashboard.k8sEnvironments.form.errors.couldntCreate");
        toast.error(errorMessage);
      })
      .finally(() => {
        setLoadingSubmit(false);
      });
  };

  const editEnv = () => {
    let newEnv = {
      name: env.name,
      path: env.path,
      description: env.description,
      is_private: env.is_private,
      logo_url: env.logo_url,
      charts: env.charts,
      external_charts: env.external_charts,
      environment_template: env.environment_template,
      doc_template: env.doc_template,
      args: env.args,
    };
    axiosInstance
      .put(`/admin/environment/kubernetes/${envId}`, newEnv)
      .then((res) => {
        navigate(`/kubernetes/environments`);
        toast.success(
          counterpart("dashboard.k8sEnvironments.form.updateSuccess")
        );
      })
      .catch((err: any) => {
        const errorMessage = err.response?.data?.message || 
          counterpart("dashboard.k8sEnvironments.form.errors.couldntUpdate");
        toast.error(errorMessage);
      })
      .finally(() => {
        setLoadingSubmit(false);
      });
  };

  const addEnvHandler = () => {
    if (env.name === "") {
      setIsInvalid(true);
      return null;
    }
    if (selectedObjects.length === 0) {
      toast.error(
        counterpart("dashboard.k8sEnvironments.form.errors.mustSelectChart")
      );
      return null;
    }
    setLoadingSubmit(true);
    let charts = "";
    selectedObjects.map((chart) => {
      if (externalRoles.find((role) => role.name === chart)) {
        return null;
      }
      charts += chart + ";";
      return null;
    });
    env.charts = charts.substring(0, charts.length - 1);
    env.external_charts = externalRoles.length > 0 ? externalRoles : null;
    env.args = args;
    if (envId) {
      editEnv();
      return;
    }
    addEnv();
  };

  const fetchCharts = () =>
    axiosInstance
      .get(`/admin/environment/kubernetes/charts`)
      .then((res) => res.data.map((chart: any) => chart.name));

  const initializeEdit = () => {
    // the environment is shown even when the charts can't be listed: the error is already notified
    Promise.all([
      axiosInstance.get(`/admin/environment/kubernetes/${envId}`),
      fetchCharts().catch(() => []),
    ])
      .then(([envRes, charts]: any) => {
        const externalCharts = jsonList(envRes.data.external_roles);
        const selectedCharts = (envRes.data.roles || "").split(";").filter(Boolean)
          .concat(externalCharts.map((role) => role.name));
        setEnv(envRes.data);
        setArgs(jsonList(envRes.data.args));
        setExternalRoles(externalCharts);
        setAllObjects(charts);
        setSelectedObjects(selectedCharts);
        setUnselectedObjects(charts.filter((chart: any) => !selectedCharts.includes(chart)));
      })
      .catch(() => navigate(`/kubernetes/environments`))
      .finally(() => {
        setLoading(false);
      });
  };

  const initializeCreate = () => {
    fetchCharts()
      .then((charts: any) => {
        setAllObjects(charts);
        setUnselectedObjects(charts);
      })
      .catch(() => {})
      .finally(() => {
        setLoading(false);
      });
  };

  const handleExternalRoleAdd = (externalRole: any) => {
    if (
      externalRoles.find((role) => role.name === externalRole.name) ||
      allObjects.find((role) => role.name === externalRole.name)
    ) {
      toast.error(
        counterpart("dashboard.k8sEnvironments.form.externalChartAlreadyExist")
      );
      return;
    }
    setUnselectedObjects([...unselectedObjects, externalRole.name]);
    setExternalRoles([...externalRoles, externalRole]);
  };

  const handleExternalRoleDelete = (roleName: any) => {
    setExternalRoles(externalRoles.filter((role) => role.name !== roleName));
    setUnselectedObjects(unselectedObjects.filter((role) => role !== roleName));
    setSelectedObjects(selectedObjects.filter((role) => role !== roleName));
  };

  return {
    env,
    setEnv,
    args,
    setArgs,
    allObjects,
    selectedObjects,
    unselectedObjects,
    setSelectedObjects,
    setUnselectedObjects,
    loading,
    loadingSubmit,
    isInvalid,
    addEnvHandler,
    externalRoles,
    handleExternalRoleAdd,
    handleExternalRoleDelete,
  };
};

export default useEnvironmentForm;
