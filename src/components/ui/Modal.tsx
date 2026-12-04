"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

/** Accessible dialog on the native <dialog> element (focus trap + Esc built in). */
export function Modal({ open, onClose, title, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="modal-title"
      className="m-auto w-[min(440px,calc(100vw-32px))] rounded-2xl bg-white p-0 text-ink shadow-lift backdrop:bg-navy-deep/40 backdrop:backdrop-blur-[2px]"
      data-lenis-prevent
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 id="modal-title" className="font-serif text-xl font-bold text-navy">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="grid size-9 place-items-center rounded-full text-muted transition hover:bg-soft hover:text-navy"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="px-6 py-5">{children}</div>
    </dialog>
  );
}
