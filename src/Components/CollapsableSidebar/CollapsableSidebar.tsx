import { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import classes from "./CollapsableSidebar.module.css";
import GlobalContext from "../../Context/GlobalContext";
import { useSidebar } from "../../Hooks/useSidebar";
import Tooltip from "../Common/Tooltip";
import logoimage, { isExternalLogo } from "../../utils/customizedLogo";
import lightLogo from "../../assets/images/cwcloud-whitemode.png";
import darkLogo from "../../assets/images/cwcloud-darkmode.png";

const MOBILE_QUERY = "(max-width: 899.95px)";

interface CollapsableSidebarProps {
  children: React.ReactNode;
}

// Same sidebar as cwclock: an icon rail that expands with labels, the toggle
// button right below the logo and before the navigation items.
function CollapsableSidebar(props: CollapsableSidebarProps) {
  const { open, handleDrawerClose, handleDrawerOpen } = useSidebar();
  const context = useContext(GlobalContext);
  const isEnglish = context.language !== "fr";

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    if (media.matches) handleDrawerClose();
    const onChange = (e: any) => e.matches && handleDrawerClose();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
    //eslint-disable-next-line
  }, []);

  const expandedLogo = logoimage(context.mode === "dark" ? darkLogo : lightLogo);
  const collapsedLogo = logoimage("/favicon.ico");
  // Only an external logo gets the dark-mode badge: its lettering may be dark.
  const badgeClass = isExternalLogo() ? classes.logoBadge : "";
  const homeLabel = isEnglish ? "Back to home" : "Retour à l'accueil";
  const toggleLabel = open
    ? isEnglish ? "Collapse sidebar" : "Réduire le menu"
    : isEnglish ? "Expand sidebar" : "Déplier le menu";

  return (
    <aside className={`${classes.sidebarCol} ${open ? classes.sidebarColExpanded : ""} ${classes.noScrollbar}`}>
      <div className={classes.logoBlock}>
        {open ? (
          <>
            <Link to="/dashboard" className={`${classes.logoLink} ${badgeClass}`} aria-label={homeLabel} title={homeLabel}>
              <img src={expandedLogo} className={classes.logo} alt="CWCloud" />
            </Link>
            {(process.env.REACT_APP_CWCLOUD_UI_LABEL || process.env.REACT_APP_CWCLOUD_UI_URL) && (
              <span className={classes.logoText}>
                {process.env.REACT_APP_CWCLOUD_UI_LABEL}
                <span className={classes.logoUrl}>{process.env.REACT_APP_CWCLOUD_UI_URL}</span>
              </span>
            )}
          </>
        ) : (
          <Link to="/dashboard" className={`${classes.logoLink} ${badgeClass} ${classes.logoLinkSmall}`} aria-label={homeLabel} title={homeLabel}>
            <img src={collapsedLogo} className={classes.logoSmall} alt="CWCloud" />
          </Link>
        )}
      </div>
      <Tooltip label={toggleLabel} position="right" className={classes.toggleTooltip}>
        <button
          type="button"
          className={classes.sidebarToggle}
          onClick={open ? handleDrawerClose : handleDrawerOpen}
          aria-label={toggleLabel}
        >
          {open ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      </Tooltip>
      <nav className={classes.nav}>{props.children}</nav>
    </aside>
  );
}

interface SidebarSectionProps {
  title: string;
  children: React.ReactNode;
}

// A titled group of entries separated from the ones above (the admin
// features below the user ones, like uprodit). Collapsed, only the separator
// line remains.
export function SidebarSection({ title, children }: SidebarSectionProps) {
  const { open } = useSidebar();
  return (
    <div className={classes.section} role="group" aria-label={title}>
      {open && <span className={classes.sectionTitle}>{title}</span>}
      {children}
    </div>
  );
}

export default CollapsableSidebar;
