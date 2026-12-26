import React, { useEffect, useRef, useState } from "react";
import styles from "./Dropdown.module.css";

interface DropdownProps {
  trigger: React.ReactNode;
  align?: string;
  direction?: string;
  className?: string;
  triggerClassName?: string;
  title?: string;
  disabled?: boolean;
  children: any;
}

// Minimal replacement for react-bootstrap's Dropdown: a trigger button that
// opens an absolutely-positioned menu, closed on outside click or Escape.
const Dropdown = ({ trigger, align = "start", direction = "down", className = "", triggerClassName = "", title, disabled, children }: DropdownProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: any) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e: any) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={`${styles.dropdown} ${className}`} ref={ref}>
      <button
        type="button"
        className={`${styles.trigger} ${triggerClassName}`}
        onClick={() => setOpen(!open)}
        title={title}
        disabled={disabled}
      >
        {trigger}
      </button>
      {!disabled && open && (
        <div
          className={`${styles.menu} ${align === "end" ? styles.alignEnd : ""} ${
            direction === "up" ? styles.dropUp : ""
          }`}
        >
          {typeof children === "function" ? children(() => setOpen(false)) : children}
        </div>
      )}
    </div>
  );
};

interface DropdownItemProps {
  active?: boolean;
  className?: string;
  [prop: string]: any;
}

export const DropdownItem = ({ active, className = "", ...props }: DropdownItemProps) => (
  <button
    type="button"
    className={`${styles.item} ${active ? styles.itemActive : ""} ${className}`}
    {...props}
  />
);

interface DropdownTextProps {
  className?: string;
  [prop: string]: any;
}

export const DropdownText = ({ className = "", ...props }: DropdownTextProps) => (
  <div className={`${styles.text} ${className}`} {...props} />
);

export const DropdownDivider = () => <div className={styles.divider} />;

export default Dropdown;
