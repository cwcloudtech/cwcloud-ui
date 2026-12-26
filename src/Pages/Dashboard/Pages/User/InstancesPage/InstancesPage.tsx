import { useState, useContext, useEffect } from "react";
import LoadingButton from "../../../../../Components/LoadingButton/LoadingButton";
import { Row, Col } from "reactstrap";
// import classes from "./InstancesPage.module.css";
import "../../../../../common.css";
import CardComponent from "../../../../../Components/Cards/CardComponent/CardComponent";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { TextField } from "@mui/material";
import axios from "../../../../../utils/axios";
import { isBlank } from "../../../../../utils/common";
import GlobalContext from "../../../../../Context/GlobalContext";
import Tooltip from "@mui/material/Tooltip";
import IconButton from "@mui/material/IconButton";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import Fade from "@mui/material/Fade";
import Translate from "../../../../../Components/Translate/Translate";
import DeleteModal from "../../../../../Components/Modal/DeleteModal";
import { toast } from "react-toastify";
import DataTable from "../../../../../Components/Table/DataTable";
import formateDate from "../../../../../utils/FormateDate";
import filteredListWithoutRemovedElement from "../../../../../utils/filter";
import InputAdornment from "@mui/material/InputAdornment";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import CustomPowerIcon from "../../../../../Components/CustomIcon/CustomPowerIcon";
import CustomRerunIcon from "../../../../../Components/CustomIcon/CustomRerunIcon";
import CustomDeleteIcon from "../../../../../Components/CustomIcon/CustomDeleteIcon";
import RebootModal from "../../../../../Components/Modal/ActionModals/RebootModal";
import PowerModal from "../../../../../Components/Modal/ActionModals/PowerModal";
import ForceActiveModal from "../../../../../Components/Modal/ActionModals/ForceActiveModal";
import type { GridColDef } from "@mui/x-data-grid";

interface InstancesPageProps {
  containerStyles?: any;
}

function InstancesPage(props: InstancesPageProps) {
  const location = useLocation();
  const currentPath = location.pathname;
  const is_admin = currentPath === "/admin/instances";
  const nextPath = is_admin ? "/admin/instances/create" : "/instances/create";
  const [instances, setInstances] = useState<any[]>([]);
  const [filtredInstances, setFiltredInstances] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { selectedProvider, region, counterpart, setIsGlobal, user } =
    useContext(GlobalContext);
  const [selectedInstance, setSelectedInstance] = useState<any>(null);
  const [multiSelection, setMultiSelection] = useState(false);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [showConfirmRebootModal, setshowConfirmRebootModal] = useState(false);
  const [showConfirmPowerModal, setshowConfirmPowerModal] = useState(false);
  const [showForceActiveModal, setShowForceActiveModal] = useState(false);
  const [forcingActive, setForcingActive] = useState(false);
  const [selectedDeletionItems, setSelectedDeletionItems] = useState<any[]>([]);
  const navigate = useNavigate();
  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: counterpart("dashboard.instancesPage.table.id"),
      width: 200,
      renderCell: (params) => (
        <Link
          to={
            is_admin ? `/admin/instance/${params.id}` : `/instance/${params.id}`
          }
        >
          {params.id}
        </Link>
      ),
    },
    {
      field: "name",
      headerName: counterpart("dashboard.instancesPage.table.name"),
      width: 200,
    },
    {
      field: "ip_address",
      headerName: counterpart("dashboard.instancesPage.table.ip_address"),
      width: 200,
      renderCell: (params) => params.row.ip_address === "Null" ? counterpart("common.state.inProgress") : params.row.ip_address,
    },
    {
      field: "type",
      headerName: counterpart("dashboard.instancesPage.table.size"),
      width: 100,
    },
    {
      field: "status",
      headerName: counterpart("dashboard.instancesPage.table.status"),
      width: 130,
      renderCell: (params) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          {params.row.status}
          {user?.is_admin && params.row.status === "starting" && (
            <Tooltip title={counterpart("dashboard.instancesPage.forceActive.title")} placement="bottom">
              <IconButton
                size="small"
                color="success"
                aria-label={counterpart("dashboard.instancesPage.forceActive.title")}
                style={{ marginLeft: "5px" }}
                onClick={() => {
                  setSelectedInstance(params.row);
                  setShowForceActiveModal(true);
                }}
              >
                <CheckCircleOutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </div>
      ),
    },
    {
      field: "created_at",
      headerName: counterpart("dashboard.instancesPage.table.created"),
      width: 200,
      renderCell: (params) => formateDate(params.row.created_at),
    },
    {
      field: "action",
      headerName: counterpart("dashboard.instancesPage.table.actions"),
      width: 100,
      renderCell: (params) => {
        return (
          <div>
            <CustomPowerIcon
              onClick={() => onPrePowerHandler(params.row)}
              title={
                params.row.status === "active"
                  ? "Power Off"
                  : "Power On"
              }
            />
            <span style={{ width: "10px" }}></span>
            <CustomRerunIcon
              onClick={() => onPreRebootHandler(params.row)}
              title={counterpart("common.button.reboot")}
            />
            <span style={{ width: "10px" }}></span>
            <CustomDeleteIcon 
              onClick={() => onPreDeleteHandler(params.row)}
            />
          </div>
        );
      },
    },
  ];

  const fetchInstances = () => {
    var api_url = is_admin
      ? `/admin/instance/${selectedProvider.name}/${region.name}/all`
      : `/instance/${selectedProvider.name}/${region.name}`;
    axios
      .get(api_url)
      .then((res) => {
        setInstances(res.data);
        setFiltredInstances(res.data);
        setLoading(false);
      })
      .catch((err: any) => {
        console.error(err)
      });
  };

  useEffect(() => {
    setIsGlobal(false);
    fetchInstances();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, navigate, selectedProvider, setIsGlobal, showConfirmDeleteModal]);

  const preDeleteSelectionHandler = (selectedItems: any[]) => {
    setMultiSelection(true);
    setShowConfirmDeleteModal(true);
    const allowedInstances = [
      ...instances.filter((b) => b.user_id === user!.id).map((i) => i.id),
    ];
    setSelectedDeletionItems(
      selectedItems.filter((instanceId) =>
        allowedInstances.includes(instanceId)
      )
    );
  };

  const deleteInstancesHandler = async () => {
    setLoading(true);
    new Promise<any[]>((r, j) => {
      const deletedInstances: any[] = [];
      selectedDeletionItems.forEach((instanceId, index) => {
        var api_url = is_admin
          ? `/admin/instance/${instanceId}`
          : `/instance/${selectedProvider.name}/${region.name}/${instanceId}`;
        axios
          .delete(api_url)
          .then(() => {
            deletedInstances.push(instanceId);
            if (index === selectedDeletionItems.length - 1) {
              r(deletedInstances);
            }
          })
          .catch(() => {
            if (index === selectedDeletionItems.length - 1) {
              r(deletedInstances);
            }
          });
      });
    }).then((delete_instances) => {
      setInstances([
        ...instances.filter((p) => !delete_instances.includes(p.id)),
      ]);
      if (delete_instances.length > 0)
        toast.success(
          counterpart("dashboard.instancesPage.message.successMultiDelete")
        );
      setLoading(false);
      setShowConfirmDeleteModal(false);
    });
  };

  const filterInstances = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const searchQuery = e.target.value.trim().toLowerCase();
    if (isBlank(searchQuery)) {
      setFiltredInstances(instances);
    } else {
      const filtredInstances = instances.filter((instance) => 
        instance.name.toLowerCase().includes(searchQuery) || 
        instance.ip_address?.toLowerCase().includes(searchQuery)
      );
      setFiltredInstances(filtredInstances);
    }
  };

  const onPreDeleteHandler = (instance: any) => {
    setSelectedInstance(instance);
    setShowConfirmDeleteModal(true);
  };

  const onDeleteHandler = () => {
    setLoading(true);
    var api_url = is_admin
      ? `/admin/instance/${selectedInstance.id}`
      : `/instance/${selectedProvider.name}/${selectedInstance.region}/${selectedInstance.id}`;
    axios
      .delete(api_url)
      .then((response) => {
        deleteInstance();
        toast.success(
          counterpart("dashboard.instanceOverview.message.successDelete")
        );
        setShowConfirmDeleteModal(false);
        setLoading(false);
      })
      .catch((err: any) => {
        setShowConfirmDeleteModal(false);
        setLoading(false);
        console.log(err);
      });
  };

  const onPreRebootHandler = (instance: any) => {
    setSelectedInstance(instance);
    instance.status === "active"
      ? setshowConfirmRebootModal(true)
      : toast.error("you can't reboot your instance");
  }

  const onRebootHandler = () => {
    const payload = {
      status: "reboot",
    };
    var api_url = is_admin
      ? `/admin/instance/${selectedInstance?.id}`
      : `/instance/${selectedProvider.name}/${selectedInstance?.region}/${selectedInstance?.id}`;
    setLoading(true);
    axios
      .patch(api_url, payload)
      .then((response) => {
        toast.success(
          counterpart("dashboard.instanceOverview.message.successUpdate")
        );
        setshowConfirmRebootModal(false);
        setLoading(false);
      })
      .catch((err: any) => {
        setshowConfirmRebootModal(false);
        setLoading(false);
        console.log(err);
      });
  };

  const onPrePowerHandler = (instance: any) => {
    setSelectedInstance(instance);
    setshowConfirmPowerModal(true);
  };

  const onPowerHandler = () => {
    const updatedStatus =
      selectedInstance.status === "active" ? "poweroff" : "poweron";
    setLoading(true);
    var api_url = is_admin
      ? `/admin/instance/${selectedInstance?.id}`
      : `/instance/${selectedProvider.name}/${selectedInstance?.region}/${selectedInstance?.id}`;
    axios
      .patch(api_url, { status: updatedStatus, type: selectedInstance?.type })
      .then((response) => {
        toast.success(
          counterpart("dashboard.instanceOverview.message.successUpdate")
        );
        const newInstanceStatus =
          updatedStatus === "poweroff" ? "poweredoff" : "active";
        updateInstanceStatus(selectedInstance.id, newInstanceStatus);
        setshowConfirmPowerModal(false);
        setLoading(false);
      })
      .catch((err: any) => {
        setshowConfirmPowerModal(false);
        setLoading(false);
        console.log(api_url);
      });
  };

  const updateInstanceStatus = (instanceId: any, newStatus: string) => {
    const update = (list: any[]) =>
      list.map((instance) =>
        instance.id === instanceId ? { ...instance, status: newStatus } : instance
      );
    setInstances(update);
    setFiltredInstances(update);
  };

  const onForceActiveHandler = () => {
    setForcingActive(true);
    axios
      .post(`/admin/instance/${selectedInstance.id}/activate`)
      .then(() => {
        updateInstanceStatus(selectedInstance.id, "active");
        toast.success(
          counterpart("dashboard.instanceOverview.message.successUpdate")
        );
      })
      .catch((err: any) => {
        // it isn't starting anymore: the table shows its real status
        fetchInstances();
        console.error(err);
      })
      .finally(() => {
        setForcingActive(false);
        setShowForceActiveModal(false);
      });
  };

  const deleteInstance = (instanceId?: any) => {
    setInstances(filteredListWithoutRemovedElement(instanceId, instances));
    setFiltredInstances(
      filteredListWithoutRemovedElement(instanceId, filtredInstances)
    );
  };

  return (
    <CardComponent
      containerStyles={props.containerStyles}
      title={counterpart("dashboard.instancesPage.title")}
      subtitle={counterpart("dashboard.instancesPage.description")}
      link={counterpart("dashboard.instancesPage.learnMore")}
    >
      <RebootModal
        isOpen={showConfirmRebootModal}
        toggle={() => setshowConfirmRebootModal(!showConfirmRebootModal)}
        onReboot={onRebootHandler}
        name={selectedInstance ? selectedInstance.name : "undef"}
        loading={loading}
        type={selectedInstance ? selectedInstance.type : "undef"}
      />
      <PowerModal
        isOpen={showConfirmPowerModal}
        toggle={() => setshowConfirmPowerModal(!showConfirmPowerModal)}
        onPower={onPowerHandler}
        name={selectedInstance ? selectedInstance.name : "undef"}
        loading={loading}
        status={selectedInstance ? selectedInstance.status : "undef"}
      />
      <ForceActiveModal
        isOpen={showForceActiveModal}
        toggle={() => setShowForceActiveModal(!showForceActiveModal)}
        onConfirm={onForceActiveHandler}
        name={selectedInstance?.name}
        loading={forcingActive}
      />
      <DeleteModal
        resourceName={"instance"}
        multi={multiSelection}
        isOpen={showConfirmDeleteModal}
        toggle={() => setShowConfirmDeleteModal(!showConfirmDeleteModal)}
        onMultiDelete={deleteInstancesHandler}
        onDelete={onDeleteHandler}
        name={selectedInstance ? selectedInstance.name : "undef"}
        loading={loading}
      />
      <Row>
        <Col>
          <div style={{ paddingBottom: "20px" }} className="instanceCreation">
            <TextField
              onChange={(e) => filterInstances(e)}
              label={counterpart(
                "dashboard.addInstance.inputs.search.placeholder"
              )}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchOutlinedIcon />
                  </InputAdornment>
                ),
              }}
              size="small"
              fullWidth
            />
            <Tooltip
              TransitionComponent={Fade}
              TransitionProps={{ timeout: 600 }}
              title={
                <h5 className="tootltipValue">
                  <Translate content="dashboard.instancesPage.addInstance" />
                </h5>
              }
              placement="bottom"
            >
              <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={() => navigate(nextPath)}><Translate content="common.button.add" /></LoadingButton>
            </Tooltip>
          </div>
        </Col>
      </Row>
      <DataTable
        icon={"fa-solid fa-microchip"}
        createUrl={nextPath}
        emptyMessage={counterpart("dashboard.instancesPage.emptyMessage")}
        createMessage={counterpart("dashboard.instancesPage.createMessage")}
        checkboxSelection
        columns={columns}
        setMultiSelection={setMultiSelection}
        rows={filtredInstances}
        onDeleteSelection={preDeleteSelectionHandler}
      />
    </CardComponent>
  );
}

export default InstancesPage;
