import { Suspense, lazy, useContext, useState } from "react";
import GlobalContext from "../../../Context/GlobalContext";
import { useSidebarItems } from "../../../Hooks/useSidebarItems";
import SidebarMenuItem from "../../../Components/CollapsableSidebar/SidebarMenuItem/SidebarMenuItem";
import CollapsableSidebar, { SidebarSection } from "../../../Components/CollapsableSidebar/CollapsableSidebar";

const WebCliModal = lazy(() => import("../../../Components/WebCli/WebCliModal"));

// One sidebar, like cwclock, with the admin features in their own section
// below the user ones (for admins only), like uprodit.
function Sidebar() {
  const context = useContext(GlobalContext);
  const [webCliOpen, setWebCliOpen] = useState(false);
  const { sidebarAdminItems, sidebarUserItems } = useSidebarItems();
  const visible = (items: any) => items.filter(({ condition = true }: any) => condition);
  const userEntries = visible(sidebarUserItems);
  const adminEntries = context.user!.is_admin ? visible(sidebarAdminItems) : [];

  const actions: Record<string, () => void> = { webCli: () => setWebCliOpen(true) };

  const renderEntry = (prefix: string) => ({ id, titleKey, iconClass, path, items, action, children }: any) => (
    <SidebarMenuItem
      key={`${prefix}-${id}`}
      id={id}
      items={items}
      title={context.counterpart(titleKey)}
      iconClass={iconClass}
      path={path}
      onClick={actions[action]}
    >
      {children &&
        children.map((child: any) => (
          <SidebarMenuItem
            key={child.id}
            id={child.id}
            title={context.counterpart(child.titleKey)}
            level={2}
            path={child.path}
          />
        ))}
    </SidebarMenuItem>
  );

  return (
    <CollapsableSidebar>
      {userEntries.map(renderEntry("user"))}
      {adminEntries.length > 0 && (
        <SidebarSection title={context.counterpart("sidebar.administration")}>
          {adminEntries.map(renderEntry("admin"))}
        </SidebarSection>
      )}
      {webCliOpen && (
        <Suspense fallback={null}>
          <WebCliModal onClose={() => setWebCliOpen(false)} />
        </Suspense>
      )}
    </CollapsableSidebar>
  );
}

export default Sidebar;
