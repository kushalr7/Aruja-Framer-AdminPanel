import React, {
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
  ReactNode,
} from "react";

export interface MenuProps {
  open: boolean;
  onClose: () => void;
  className?: string;
  children: ReactNode;
  align?: "right" | "left";
}

const Menu = forwardRef<HTMLDivElement, MenuProps>(
  (
    { open, onClose, className = "", children, align = "right" },
    externalRef
  ) => {
    const localRef = useRef<HTMLDivElement>(null);

    useImperativeHandle(externalRef, () => localRef.current as HTMLDivElement);

    useEffect(() => {
      if (!open) return;
      const handleClick = (event: MouseEvent) => {
        if (
          localRef.current &&
          event.target instanceof Node &&
          !localRef.current.contains(event.target)
        ) {
          onClose();
        }
      };
      document.addEventListener("mousedown", handleClick);
      return () => document.removeEventListener("mousedown", handleClick);
    }, [open, onClose]);

    if (!open) return null;

    return (
      <div
        ref={localRef}
        className={`absolute z-10 mt-2  bg-white  dark:bg-gray-700 rounded shadow-lg ${
          align === "right" ? "right-0" : "left-0"
        } ${className}`}
      >
        {children}
      </div>
    );
  }
);

Menu.displayName = "Menu";

export default Menu;