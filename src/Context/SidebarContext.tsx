import React, { createContext } from "react";
import { useMediaQuery } from "@mui/material";

export const SidebarContext = createContext<any>(undefined);

// Below this width the sidebar is a drawer over the page, opened from the navbar.
const MOBILE_QUERY = "(max-width: 899.95px)";

const STORAGE_KEY = "cwcloudSidebarExpanded";

const readExpanded = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "true";
  } catch (e: any) {
    return false;
  }
};

const writeExpanded = (value: boolean) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(value));
  } catch (e: any) {
    // storage unavailable: keep the in-memory state only
  }
};

interface SidebarProviderProps {
  children: React.ReactNode;
}

export const SidebarProvider = ({ children }: SidebarProviderProps) => {
  // Collapsed icon rail by default, like cwclock; the choice is remembered.
  const [expanded, setExpanded] = React.useState(readExpanded);
  // On a phone the drawer is closed at first, whatever was chosen on a computer.
  const mobile = useMediaQuery(MOBILE_QUERY, { noSsr: true });
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const open = mobile ? drawerOpen : expanded;
  const drawerWidth = 240;
  // DOM node right after the main sidebar where a page can render its own
  // second sidebar (CWAI conversations, Kubernetes cluster navigation).
  const [secondarySlot, setSecondarySlot] = React.useState<any>(null);

  const setSidebarOpen = (value: boolean) => {
    if (mobile) {
      setDrawerOpen(value);
      return;
    }
    setExpanded(value);
    writeExpanded(value);
  };

  const handleDrawerOpen = () => setSidebarOpen(true);
  const handleDrawerClose = () => setSidebarOpen(false);

  return (
    <SidebarContext.Provider
      value={{
        open,
        mobile,
        drawerWidth,
        handleDrawerOpen,
        handleDrawerClose,
        secondarySlot,
        setSecondarySlot,
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
};
