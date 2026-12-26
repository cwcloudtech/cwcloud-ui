import React, { createContext } from "react";

export const SidebarContext = createContext<any>(undefined);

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
  const [open, setOpen] = React.useState(readExpanded);
  const drawerWidth = 240;
  // DOM node right after the main sidebar where a page can render its own
  // second sidebar (CWAI conversations, Kubernetes cluster navigation).
  const [secondarySlot, setSecondarySlot] = React.useState<any>(null);

  const handleDrawerOpen = () => {
    setOpen(true);
    writeExpanded(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
    writeExpanded(false);
  };

  return (
    <SidebarContext.Provider
      value={{
        open,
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
