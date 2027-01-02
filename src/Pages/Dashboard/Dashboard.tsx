import React, { useEffect, useContext, lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar/Sidebar";
import IndexNavbar from "./IndexNavbar/IndexNavbar";
import { SidebarProvider } from "../../Context/SidebarContext";
import SecondarySidebarSlot from "../../Components/CollapsableSidebar/SecondarySidebar/SecondarySidebarSlot";
import classes from "./Dashboard.module.css";
import { toast } from "react-toastify";
import GlobalContext from "../../Context/GlobalContext";
import colors from "../../Context/Colors";
import { Box } from "@mui/material";

const AddInstance = lazy(() => import("./Pages/User/AddInstance/AddInstance"));
const AddProject = lazy(() => import("./Pages/User/AddProject/AddProject"));
const AttachInstance = lazy(() => import("./Pages/User/AttachInstance/AttachInstance"));
const BucketOverview = lazy(() => import("./Pages/User/BucketOverview/BucketOverview"));
const BucketExplorer = lazy(() => import("./Pages/User/BucketExplorer/BucketExplorer"));
const BucketsPage = lazy(() => import("./Pages/User/BucketsPage/BucketsPage"));
const InstanceOverview = lazy(() => import("./Pages/User/InstanceOverview/InstanceOverView"));
const InstancesPage = lazy(() => import("./Pages/User/InstancesPage/InstancesPage"));
const ProjectOverview = lazy(() => import("./Pages/User/ProjectOverview/ProjectOverview"));
const ProjectsPage = lazy(() => import("./Pages/User/ProjectsPage/ProjectsPage"));
const UserDashboard = lazy(() => import("./Pages/User/UserDashboard/UserDashboard"));
const AddEnvironment = lazy(() => import("./Pages/Admin/AddEnvironment/AddEnvironment"));
const AddUser = lazy(() => import("./Pages/Admin/AddUser/AddUser"));
const AdminAddBucket = lazy(() => import("./Pages/Admin/AdminAddBucket/AdminAddBucket"));
const EnvironmentOverview = lazy(() => import("./Pages/Admin/EnvironmentOverview/EnvironmentOverview"));
const EnvironmentsPage = lazy(() => import("./Pages/Admin/EnvironmentsPage/EnvironmentsPage"));
const UserOverview = lazy(() => import("./Pages/Admin/UserOverview/UserOverview"));
const UsersPage = lazy(() => import("./Pages/Admin/UsersPage/UsersPage"));
const Error = lazy(() => import("./Pages/Error/Error"));
const RegistriesPage = lazy(() => import("./Pages/User/RegistriesPage/RegistriesPage"));
const RegistryOverview = lazy(() => import("./Pages/User/RegistryOverview/RegistryOverview"));
const RegistryExplorer = lazy(() => import("./Pages/User/RegistryExplorer/RegistryExplorer"));
const AdminAddRegistry = lazy(() => import("./Pages/Admin/AdminAddRegistry/AdminAddRegistry"));
const Credentials = lazy(() => import("./Pages/User/Credentials/Credentials"));
const Settings = lazy(() => import("./Pages/User/Settings/Settings"));
const Ticket = lazy(() => import("./Pages/User/Ticket/Ticket"));
const ManageSupport = lazy(() => import("./Pages/User/ManageSupport/ManageSupport"));
const SendEmail = lazy(() => import("./Pages/User/SendEmail/SendEmail"));
const ContactForms = lazy(() => import("./Pages/User/ContactForm/ContactForms/ContactForms"));
const AddContactForm = lazy(() => import("./Pages/User/ContactForm/AddContactForm/AddContactForm"));
const ContactFormOverview = lazy(() => import("./Pages/User/ContactForm/ContactFormOverview/ContactFormOverview"));
const FunctionsPage = lazy(() => import("./Pages/User/Faas/FunctionsPage/FunctionsPage"));
const AddFunction = lazy(() => import("./Pages/User/Faas/AddFunction/AddFunction"));
const FunctionOverview = lazy(() => import("./Pages/User/Faas/FunctionOverview/FunctionOverview"));
const TriggersPage = lazy(() => import("./Pages/User/Faas/TriggersPage/TriggersPage"));
const AddCronFunction = lazy(() => import("./Pages/User/Faas/AddCronFunction/AddCronFunction"));
const InvocationsPage = lazy(() => import("./Pages/User/Faas/InvocationsPage/InvocationsPage"));
const InvokeFunction = lazy(() => import("./Pages/User/Faas/InvokeFunction/InvokeFunction"));
const AdminFunctionsPage = lazy(() => import("./Pages/Admin/Faas/AdminFunctionsPage/AdminFunctionsPage"));
const AdminFunctionEdit = lazy(() => import("./Pages/Admin/Faas/AdminFunctionEdit/AdminFunctionEdit"));
const AdminInvocationsPage = lazy(() => import("./Pages/Admin/Faas/AdminInvocationsPage/AdminInvocationsPage"));
const AdminTriggersPage = lazy(() => import("./Pages/Admin/Faas/AdminTriggersPage/AdminTriggersPage"));
const ClusterOverview = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/Cluster/ClusterOverview"));
const ClusterManagementContainer = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/ClusterContainer/ClusterManagementContainer"));
const Services = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/ServiceDiscovery/Services/Services"));
const ServiceForm = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/ServiceDiscovery/Services/ServiceForm"));
const Ingress = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/ServiceDiscovery/Ingresses/Ingresses"));
const HorizontalPodAutoscaler = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/ServiceDiscovery/HorizontalPodAutoscaler"));
const Secrets = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/Storage/Secrets/Secrets"));
const IngressForm = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/ServiceDiscovery/Ingresses/IngressForm"));
const ConfigMapForm = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/Storage/ConfigMaps/ConfigMapForm"));
const ConfigMaps = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/Storage/ConfigMaps/ConfigMaps"));
const SecretsForm = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/Storage/Secrets/SecretsForm"));
const K8sAppsPage = lazy(() => import("./Pages/User/K8sApplications/Page/K8sAppsPage"));
const AddK8sApplication = lazy(() => import("./Pages/User/K8sApplications/Create/AddK8sApplication"));
const K8sEnvironements = lazy(() => import("./Pages/Admin/Kubernetes/Environments/K8sEnvironements"));
const K8sClusters = lazy(() => import("./Pages/Admin/Kubernetes/Clusters/K8sClusters"));
const K8sEnvironmentForm = lazy(() => import("./Pages/Admin/Kubernetes/K8sEnvironmentForm/K8sEnvironmentForm"));
const K8sAppOverview = lazy(() => import("./Pages/User/K8sApplications/Overview/K8sOverview"));
const AddObjectType = lazy(() => import("./Pages/User/iot/AddObjectType/AddObjectType"));
const IotOverviewPage = lazy(() => import("./Pages/User/iot/Overview/IotOverview"));
const ObjectType = lazy(() => import("./Pages/User/iot/ObjectType/ObjectType"));
const Device = lazy(() => import("./Pages/User/iot/Device/Device"));
const Devices = lazy(() => import("./Pages/User/iot/Devices/Devices"));
const AddData = lazy(() => import("./Pages/User/iot/AddData/AddData"));
const Environments = lazy(() => import("./Pages/User/UserDashboard/Environments"));
const AddDnsRecord = lazy(() => import("./Pages/Admin/AdminDnsRecords/Create/AddDnsRecord"));
const AdminDnsOverview = lazy(() => import("./Pages/Admin/AdminDnsRecords/Overview/AdminDnsOverview"));
const AddMonitor = lazy(() => import("./Pages/User/Observability/AddMonitor/AddMonitor"));
const Monitors = lazy(() => import("./Pages/User/Observability/Monitors/Monitors"));
const MonitorOverview = lazy(() => import("./Pages/User/Observability/MonitorOverview/MonitorOverview"));
const KVStorage = lazy(() => import("./Pages/User/KVStorage/Overview/KVStorage"));
const AddKV = lazy(() => import("./Pages/User/KVStorage/AddKV/AddKV"));
const EditKV = lazy(() => import("./Pages/User/KVStorage/EditKV/EditKV"));
const AdminApiKeys = lazy(() => import("./Pages/Admin/AdminApiKeys/AdminApiKeys"));
const AdminAddApiKey = lazy(() => import("./Pages/Admin/AdminApiKeys/AdminAddApiKey"));
const AdminIps = lazy(() => import("./Pages/Admin/AdminIps/AdminIps"));
const AdminAudit = lazy(() => import("./Pages/Admin/AdminAudit/AdminAudit"));
const PodLogs = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/PodLogs/PodLogs"));
const PodTerminal = lazy(() => import("./Pages/Admin/Kubernetes/ClusterManagement/PodTerminal/PodTerminal"));
function Dashboard() {
  const _mode = useContext(GlobalContext).mode;
  const { pathname } = useLocation();
  const state = useLocation();
  useEffect(() => {
    state && toast.success(state.state);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <SidebarProvider>
        <Box
          sx={{ display: "flex" }}
          className={classes.container}
          style={{ background: colors.mainBackground[_mode] }}
        >
          <Sidebar />
          <SecondarySidebarSlot />
          <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: { xs: 1.5, md: 3 } }}>
            <IndexNavbar />
            <SecondarySidebarSlot inPage />
            <div className={classes.contentBlock}>
              <Suspense fallback={null}>
              <Routes>
                {/* Admin Routes */}
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route
                  path="/admin/projects"
                  element={<ProjectsPage />}
                />
                <Route 
                path="/kubernetes/pod-logs/:podName/:namespace" 
                 element={<PodLogs />} 
                />
                <Route 
                  path="/kubernetes/pod-terminal/:podName/:namespace" 
                   element={<PodTerminal />} 
                />
                <Route
                  path="/admin/projects/create"
                  element={<AddProject />}
                />
                <Route
                  path="/admin/project/:projectId"
                  element={<ProjectOverview />}
                />
                <Route
                  path="/admin/instances"
                  element={<InstancesPage />}
                />
                <Route
                  path="/admin/instances/attach/:projectId"
                  element={<AttachInstance />}
                />
                <Route
                  path="/admin/instances/create"
                  element={<AddInstance />}
                />
                <Route
                  path="/admin/instance/:instanceId"
                  element={<InstanceOverview />}
                />
                <Route path="/admin/buckets" element={<BucketsPage />} />
                <Route
                  path="/admin/buckets/create"
                  element={<AdminAddBucket />}
                />
                <Route
                  path="/admin/bucket/:bucketId"
                  element={<BucketOverview />}
                />
                <Route
                  path="/admin/bucket/:bucketId/explore"
                  element={<BucketExplorer />}
                />
                <Route
                  path="/admin/registries"
                  element={<RegistriesPage />}
                />
                <Route
                  path="/admin/registries/create"
                  element={<AdminAddRegistry />}
                />
                <Route
                  path="/admin/registry/:registryId"
                  element={<RegistryOverview />}
                />
                <Route
                  path="/admin/registry/:registryId/explore"
                  element={<RegistryExplorer />}
                />
                <Route
                  path="/admin/support"
                  element={<ManageSupport />}
                />
                <Route
                  path="/admin/support/:ticketId"
                  element={<Ticket />}
                />
                <Route
                  path="/admin/function/overview"
                  element={<AdminFunctionsPage />}
                />
                <Route
                  path="/admin/function/add"
                  element={<AddFunction />}
                />
                <Route
                  path="/admin/function/:id"
                  element={<AdminFunctionEdit />}
                />
                <Route
                  path="/admin/invocations"
                  element={<AdminInvocationsPage />}
                />
                <Route
                  path="/admin/invoke/:id"
                  element={<InvokeFunction />}
                />
                <Route
                  path="/admin/triggers"
                  element={<AdminTriggersPage />}
                />
                <Route
                  path="/admin/schedule/:id"
                  element={<AddCronFunction />}
                />
                <Route path="/admin/kv" element={<KVStorage />} />
                <Route path="/admin/kv/edit/:key" element={<EditKV />} />
                <Route
                  path="/admin/iot/overview"
                  element={<IotOverviewPage />}
                />
                <Route path="/admin/iot/devices" element={<Devices />} />
                <Route
                  path="/admin/iot/add/object-type"
                  element={<AddObjectType />}
                />
                <Route
                  path="/admin/iot/object-type/:id"
                  element={<ObjectType />}
                />
                <Route
                  path="/admin/iot/add/device"
                  element={<Device />}
                />
                <Route path="/admin/iot/add/data" element={<AddData />} />
                <Route path="/admin/monitors" element={<Monitors />} />
                <Route path="/admin/monitor/add" element={<AddMonitor />} />
                <Route path="/admin/monitor/:id" element={<MonitorOverview />} />
                <Route path="/admin/api-keys" element={<AdminApiKeys />} />
                <Route path="/admin/api-keys/create" element={<AdminAddApiKey />} />
                <Route path="/admin/ips" element={<AdminIps />} />
                <Route path="/admin/audit" element={<AdminAudit />} />
                <Route
                  path="/admin/environment/overview"
                  element={<EnvironmentsPage />}
                />
                <Route
                  path="/admin/environment/add"
                  element={<AddEnvironment />}
                />
                <Route
                  path="/admin/environment/:id"
                  element={<EnvironmentOverview />}
                />
                <Route path="/admin/email" element={<SendEmail />} />
                <Route path="/admin/emails" element={<Navigate to="/admin/email" replace />} />
                <Route path="/admin/contactForms" element={<ContactForms />} />
                <Route path="/admin/contactForm/add" element={<AddContactForm />} />
                <Route path="/admin/contactForm/:id" element={<ContactFormOverview />} />
                <Route
                  path="/admin/dns-records/overview"
                  element={<AdminDnsOverview />}
                />
                <Route
                  path="/admin/dns-records/add"
                  element={<AddDnsRecord />}
                />
                <Route path="/users/overview" element={<UsersPage />} />
                <Route path="/users/add" element={<AddUser />} />
                <Route path="/user/:userId" element={<UserOverview />} />
                {/* User routes */}
                <Route
                  path="/dashboard/environments"
                  element={<Environments />}
                />
                <Route path="/credentials" element={<Credentials />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/create" element={<AddProject />} />
                <Route
                  path="/project/:projectId"
                  element={<ProjectOverview />}
                />
                <Route path="/instances" element={<InstancesPage />} />
                <Route
                  path="/instances/attach/:projectId"
                  element={<AttachInstance />}
                />
                <Route
                  path="/instances/create"
                  element={<AddInstance />}
                />
                <Route
                  path="/instance/:instanceId"
                  element={<InstanceOverview />}
                />
                <Route path="/buckets" element={<BucketsPage />} />
                <Route
                  path="/bucket/:bucketId"
                  element={<BucketOverview />}
                />
                <Route
                  path="/bucket/:bucketId/explore"
                  element={<BucketExplorer />}
                />
                <Route path="/registries" element={<RegistriesPage />} />
                <Route
                  path="/registry/:registryId"
                  element={<RegistryOverview />}
                />
                <Route
                  path="/registry/:registryId/explore"
                  element={<RegistryExplorer />}
                />
                <Route path="/support" element={<ManageSupport />} />
                <Route path="/support/:ticketId" element={<Ticket />} />
                <Route
                  path="/function/overview"
                  element={<FunctionsPage />}
                />
                <Route path="/function/add" element={<AddFunction />} />
                <Route
                  path="/function/:id"
                  element={<FunctionOverview />}
                />
                <Route
                  path="/invocations"
                  element={<InvocationsPage />}
                />
                <Route path="/invoke/:id" element={<InvokeFunction />} />
                <Route path="/triggers" element={<TriggersPage />} />
                <Route
                  path="/schedule/:id"
                  element={<AddCronFunction />}
                />
                <Route path="/kv" element={<KVStorage />} />
                <Route path="/kv/create" element={<AddKV />} />
                <Route path="/kv/edit/:key" element={<EditKV />} />
                <Route
                  path="/iot/overview"
                  element={<IotOverviewPage />}
                />
                <Route path="/iot/devices" element={<Devices />} />
                <Route
                  path="/iot/add/object-type"
                  element={<AddObjectType />}
                />
                <Route
                  path="/iot/object-type/:id"
                  element={<ObjectType />}
                />
                <Route path="/iot/add/device" element={<Device />} />
                <Route path="/iot/add/data" element={<AddData />} />
                <Route path="/monitors" element={<Monitors />} />
                <Route path="/monitor/add" element={<AddMonitor />} />
                <Route path="/monitor/:id" element={<MonitorOverview />} />
                <Route path="/email" element={<SendEmail />} />
                <Route path="/contactForms" element={<ContactForms />} />
                <Route path="/contactForm/add" element={<AddContactForm />} />
                <Route path="/contactForm/:id" element={<ContactFormOverview />} />
                <Route path="/k8s-applications">
                  <Route path="" element={<K8sAppsPage />} />
                  <Route path="app/:appId" element={<K8sAppOverview />} />
                  <Route path="create" element={<AddK8sApplication />} />
                </Route>
                <Route
                  path="/kubernetes/environments"
                  element={<K8sEnvironements />}
                />
                <Route
                  path="/kubernetes/environment/create"
                  element={<K8sEnvironmentForm />}
                />
                <Route
                  path="/kubernetes/environment/:envId/edit"
                  element={<K8sEnvironmentForm />}
                />
                <Route
                  path="/kubernetes/clusters"
                  element={<K8sClusters />}
                />
                <Route
                  path="/kubernetes/cluster/:clusterId"
                  element={<ClusterManagementContainer />}
                >
                  <Route path="" element={<ClusterOverview />} />
                  <Route path="serviceDiscovery">
                    <Route path="services">
                      <Route path="explore" element={<Services />} />
                      <Route path="create" element={<ServiceForm />} />
                    </Route>
                    <Route path="ingresses">
                      <Route path="explore" element={<Ingress />} />
                      <Route path="create" element={<IngressForm />} />
                    </Route>
                    <Route
                      path="horizontalPodAutoscaler"
                      element={<HorizontalPodAutoscaler />}
                    />
                  </Route>
                  <Route path="storage">
                    <Route path="configMaps">
                      <Route path="explore" element={<ConfigMaps />} />
                      <Route path="create" element={<ConfigMapForm />} />
                    </Route>
                    <Route path="secrets">
                      <Route path="explore" element={<Secrets />} />
                      <Route path="create" element={<SecretsForm />} />
                    </Route>
                  </Route>
                </Route>
                <Route path="*" element={<Error />} />
              </Routes>
              </Suspense>
            </div>
          </Box>
        </Box>
    </SidebarProvider>
  );
}

export default Dashboard;
