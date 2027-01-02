import { useSidebar } from "../../../Hooks/useSidebar";
import styles from "./SecondarySidebar.module.css";

interface SecondarySidebarSlotProps {
  /** The place of the phones, in the page; else the column next to the sidebar. */
  inPage?: boolean;
}

// Placeholder right after the main sidebar, or under the navbar on a phone: pages
// fill it with a SecondarySidebar (through a portal), it stays empty otherwise.
function SecondarySidebarSlot({ inPage = false }: SecondarySidebarSlotProps) {
  const { mobile, setSecondarySlot } = useSidebar();
  if (Boolean(mobile) !== inPage) return null;
  return <div ref={setSecondarySlot} className={styles.slot} />;
}

export default SecondarySidebarSlot;
