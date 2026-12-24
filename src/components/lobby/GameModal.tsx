import { Back } from "@/components/screens/Back";

import { useEffect, useRef, type ReactNode } from "react";

/** Popup drawn inside the lobby scene. Closes on Back, a click outside it, or Escape. */
export function GameModal({
  title,
  size,
  onClose,
  children,
}: {
  title: string;
  size?: "sm" | "lg";
  onClose: () => void;
  children: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    panel.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      className="g-overlay"
      data-testid="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className="g-panel"
        data-size={size}
      >
        <div className="g-head">
          <h2 className="g-title">{title}</h2>
        </div>
        <Back to="Lobby" onClick={onClose} />
        <div className="g-body">{children}</div>
      </div>
    </div>
  );
}
