"use client";

import { useEffect, useRef } from "react";

interface ModalProps {
  open: boolean; labelledBy: string; onClose: () => void;
  className?: string; children: React.ReactNode;
}

/** Native <dialog>: focus trapping, Escape to close and focus return come from the browser. */
export function Modal({ open, labelledBy, onClose, className, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`m-auto max-h-[92dvh] w-[calc(100%-32px)] overflow-y-auto overflow-x-hidden bg-transparent p-0 pt-3 text-inherit backdrop:bg-espresso/75 ${className ?? ""}`}
    >
      {children}
    </dialog>
  );
}
