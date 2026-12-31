import LoadingButton from "../../../../../../Components/LoadingButton/LoadingButton";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { InputAdornment, TextField } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Fade from "@mui/material/Fade";
import Tooltip from "@mui/material/Tooltip";
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Translate from "../../../../../../Components/Translate/Translate";
import { Col, Row } from "reactstrap";
import CardComponent from "../../../../../../Components/Cards/CardComponent/CardComponent";
import CustomDeleteIcon from "../../../../../../Components/CustomIcon/CustomDeleteIcon";
import LoadingSpinner from "../../../../../../Components/LoadingSpinner/LoadingSpinner";
import DeleteModal from "../../../../../../Components/Modal/DeleteModal";
import DataTable from "../../../../../../Components/Table/DataTable";
import GlobalContext from "../../../../../../Context/GlobalContext";
import axios from "../../../../../../utils/axios";
import { DNS_RECORD_CREATED } from "../../../../../../utils/dnsRecordJob";
import { dnsRecordData, dnsRecordName } from "../../../../../../utils/dnsRecordName";
import classes from "./AdminDnsOverview.module.css";
import colors from "../../../../../../Context/Colors";
import CustomCopyIcon from "../../../../../../Components/CustomIcon/CustomCopyIcon";
import type { GridColDef } from "@mui/x-data-grid";

interface AdminDnsOverviewProps {
  containerStyles?: any;
}

export default function AdminDnsOverview(props: AdminDnsOverviewProps) {
  const { counterpart } = useContext(GlobalContext);
  const [selectedDeletionItems, setSelectedDeletionItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showConfirmDeleteModal, setShowConfirmDeleteModal] = useState(false);
  const [multiSelection, setMultiSelection] = useState(false);
  const [filteredDnsRecords, setFilteredDnsRecords] = useState<any[]>([]);
  const [rawDnsRecords, setRawDnsRecords] = useState<any[]>([]);
  const [dnsRecords, setDnsRecords] = useState<any[]>([]);
  const [selectedDnsRecord, setSelectedDns] = useState<any>(null);

  const navigate = useNavigate();
  const context = useContext(GlobalContext);
  const _mode = context.mode;
  const [created, setCreated] = useState(0);

  useEffect(() => {
    const refresh = (e: any) => {
      if (e.detail.provider === context.selectedDnsProvider) setCreated((n) => n + 1);
    };
    window.addEventListener(DNS_RECORD_CREATED, refresh);
    return () => window.removeEventListener(DNS_RECORD_CREATED, refresh);
  }, [context.selectedDnsProvider]);

  const columns: GridColDef[] = [
    {
      field: "record",
      headerName: counterpart("dashboard.dnsRecordsPage.explore.table.name"),
      width: 400,
      renderCell: (params) => (
        <Tooltip title={params.value} placement="top">
          <div className={classes.truncatedText}>
            {params.value}
          </div>
        </Tooltip>
      ),
    },
    {
      field: "data",
      headerName: counterpart("dashboard.dnsRecordsPage.explore.table.data"),
      width: 700,
    },
    {
      field: "ttl",
      headerName: counterpart("dashboard.dnsRecordsPage.explore.table.ttl"),
      width: 100,
    },
    {
      field: "type",
      headerName: (
        <Tooltip
          title={context.counterpart(
            "dashboard.dnsRecordsPage.message.searchTip"
          )}
          placement="top"
        >
          <span>
            {context.counterpart("dashboard.dnsRecordsPage.explore.table.type")}
          </span>
        </Tooltip>
      ) as any,
      width: 100,
    },
    {
      field: "action",
      headerName: counterpart("dashboard.dnsRecordsPage.explore.table.actions"),
      flex: 2,
      renderCell: (params) => {
        const onDelete = (e: any) => {
          e.stopPropagation();
          onPreDeleteHandler(params.id);
        };
        
        const copyDnsRecord = (e: any) => {
          e.stopPropagation();
          navigator.clipboard.writeText(dnsRecordName(params.row));
          toast.success(counterpart("dashboard.dnsRecordsPage.message.successCopyRecord"));
        };
        
        return (
          <React.Fragment>
            <CustomCopyIcon
              onClick={copyDnsRecord} 
              title={counterpart("dashboard.dnsRecordsPage.explore.copyRecord")} 
            />
            &nbsp;
            <CustomDeleteIcon onClick={onDelete} />
          </React.Fragment>
        );
      },
    },
  ];

  useEffect(() => {
    context.setIsGlobal(false);
    if (!context.selectedDnsProvider) {
      setLoading(!context.dnsProviders);
      return;
    }
    setLoading(true);
    axios
      .get(`/admin/dns/${context.selectedDnsProvider}/list`)
      .then((res) => {
        // Group the records by zone
        setRawDnsRecords(res.data);
        const groupedData = res.data.reduce((acc: any, item: any) => {
          const zone = item.zone;
          if (!acc[zone]) {
            acc[zone] = {
              zone: zone,
              data: [],
            };
          }
          // Handle both string and array formats for the data field
          const formattedData = dnsRecordData(item.data);
  
          acc[zone].data.push({
            ...item,
            data: formattedData,
          });
          return acc;
        }, {});

        const data = Object.values<any>(groupedData);
        setDnsRecords(data);
        setFilteredDnsRecords(data);
        setLoading(false);
      })
      .catch((error: any) => {
        console.error(error);
        setLoading(false);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, context.selectedDnsProvider, context.dnsProviders, created]);  

  const filterDns = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, zone: any) => {
    const searchQuery = e.target.value.trim();
    const filteredData = dnsRecords.map((dnsRecord) => {
      if (dnsRecord.zone === zone) {
        let filteredItems;
        if (searchQuery.startsWith(":")) {
          const typeQuery = searchQuery.slice(1).toUpperCase();
          filteredItems = dnsRecord.data.filter(
            (record: any) => record.type.toUpperCase() === typeQuery
          );
        } else if (!searchQuery || searchQuery === "") {
          filteredItems = dnsRecord.data;
        } else {
          filteredItems = dnsRecord.data.filter((record: any) =>
            record.record.includes(searchQuery)
          );
        }
        return {
          ...dnsRecord,
          data: filteredItems,
        };
      }
      return dnsRecord;
    });

    setFilteredDnsRecords(filteredData);
  };

  const preDeleteSelectionHandler = (selectedItems: any[]) => {
    setMultiSelection(true);
    setShowConfirmDeleteModal(true);
    setSelectedDeletionItems(
      selectedItems.map((item) => rawDnsRecords.find((p) => p.id === item))
    );
  };

  const onPreDeleteHandler = (clusterId: string | number) => {
    const recordIndex = rawDnsRecords.findIndex((p) => p.id === clusterId);
    setSelectedDns(rawDnsRecords[recordIndex]);
    setShowConfirmDeleteModal(true);
  };

  const deleteDnsRecordsHandler = async () => {
    setLoading(true);
    new Promise<any[]>((r, j) => {
      const deletedEnvs: any[] = [];
      selectedDeletionItems.forEach((item, index) => {
        var payload = {
          id: `${item.id}`,
          record_name: item.record,
          dns_zone: item.zone,
        }
        axios
          .patch(`/admin/dns/${context.selectedDnsProvider}/delete`, payload)
          .then(() => {
            deletedEnvs.push(item);
            if (index === selectedDeletionItems.length - 1) {
              r(deletedEnvs);
            }
          })
          .catch(() => {
            if (index === selectedDeletionItems.length - 1) {
              r(deletedEnvs);
            }
          });
      });
    })
      .then((deleted_envs) => {
        //? Update raw records first
        const deletedIds = deleted_envs.map((env: any) => env.id);
        const updatedRawRecords = rawDnsRecords.filter(r => !deletedIds.includes(r.id));
        setRawDnsRecords(updatedRawRecords);
        
        //? Rebuild grouped records
        const updatedGroupedRecords = regroupRecords(updatedRawRecords);
        setDnsRecords(updatedGroupedRecords);
        setFilteredDnsRecords(updatedGroupedRecords);
        
        if (deleted_envs.length > 0)
          toast.success(counterpart("dashboard.dnsRecordsPage.message.successDeleteAll"));
        setLoading(false);
        setShowConfirmDeleteModal(false);
      })
      .finally(() => {
        setMultiSelection(false);
      });
  };

  const deleteDnsHandler = () => {
    setLoading(true);
    const payload = {
      id: `${selectedDnsRecord.id}`,
      record_name: selectedDnsRecord.record,
      dns_zone: selectedDnsRecord.zone,
    }
    axios
      .patch(`/admin/dns/${context.selectedDnsProvider}/delete`, payload)
      .then((response) => {
        //? Update raw records first
        const updatedRawRecords = rawDnsRecords.filter(r => r.id !== selectedDnsRecord.id);
        setRawDnsRecords(updatedRawRecords);
        
        //? Rebuild grouped records
        const updatedGroupedRecords = regroupRecords(updatedRawRecords);
        setDnsRecords(updatedGroupedRecords);
        setFilteredDnsRecords(updatedGroupedRecords);
        
        toast.success(counterpart("dashboard.dnsRecordsPage.message.successDelete"));
        setShowConfirmDeleteModal(false);
        setLoading(false);
      })
      .catch((err: any) => {
        setShowConfirmDeleteModal(false);
        setLoading(false);
      });
  };

  const regroupRecords = (records: any[]) => {
    const groupedData = records.reduce((acc, item) => {
      const zone = item.zone;
      if (!acc[zone]) {
        acc[zone] = {
          zone: zone,
          data: [],
        };
      }

      const formattedData = dnsRecordData(item.data);
  
      acc[zone].data.push({
        ...item,
        data: formattedData,
      });
      return acc;
    }, {});
    
    return Object.values<any>(groupedData);
  };

  const handleAddDnsRecord = () => {
    navigate("/admin/dns-records/add");
  };

  if (loading) return <LoadingSpinner />;
  return (
    <CardComponent
      containerStyles={props.containerStyles}
      title={counterpart("dashboard.dnsRecordsPage.explore.title")}
      subtitle={counterpart("dashboard.dnsRecordsPage.explore.description")}
      link={counterpart("dashboard.dnsRecordsPage.explore.learnMore")}
    >
      <DeleteModal
        resourceName={"DNS record"}
        multi={multiSelection}
        isOpen={showConfirmDeleteModal}
        toggle={() => setShowConfirmDeleteModal(!showConfirmDeleteModal)}
        onMultiDelete={deleteDnsRecordsHandler}
        onDelete={deleteDnsHandler}
        loading={loading}
        name={selectedDnsRecord ? `${dnsRecordName(selectedDnsRecord)} (${selectedDnsRecord.type})` : ""}
      />
      {filteredDnsRecords.map((dnsRecord) => (
        <Accordion key={dnsRecord.zone}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <h5 style={{ color: colors.title[_mode] }}>{dnsRecord.zone}</h5>
          </AccordionSummary>
          <AccordionDetails>
            <Row>
              <Col md="11">
                <div
                  style={{ paddingBottom: "20px" }}
                  className={classes.clusterCreation}
                >
                  <TextField
                    onChange={(e) => filterDns(e, dnsRecord.zone)}
                    placeholder={counterpart(
                      "dashboard.dnsRecordsPage.explore.searchPlaceholder"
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
                </div>
              </Col>
              <Col md="1">
                <Tooltip
                  TransitionComponent={Fade}
                  TransitionProps={{ timeout: 600 }}
                  title={
                    <h5 className="tootltipValue">
                      <Translate content="dashboard.dnsRecordsPage.explore.addDnsRecord" />
                    </h5>
                  }
                  placement="bottom"
                >
                  <LoadingButton icon="fa-solid fa-plus" className="cw-toolbar-button" onClick={handleAddDnsRecord}><Translate content="common.button.add" /></LoadingButton>
                </Tooltip>
              </Col>
              <Col md="12">
                <DataTable
                  icon={"fa-solid fa-laptop-code"}
                  onCreate={handleAddDnsRecord}
                  emptyMessage={counterpart(
                    "dashboard.dnsRecordsPage.explore.emptyMessage"
                  )}
                  createMessage={counterpart(
                    "dashboard.dnsRecordsPage.explore.addDnsRecord"
                  )}
                  checkboxSelection
                  columns={columns}
                  setMultiSelection={setMultiSelection}
                  rows={dnsRecord.data}
                  onDeleteSelection={preDeleteSelectionHandler}
                />
              </Col>
            </Row>
          </AccordionDetails>
        </Accordion>
      ))}
    </CardComponent>
  );
}
