'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

interface ModalDialogProps {
  labelledBy: string;
  className?: string;
  active?: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function ModalDialog({ labelledBy, className = '', active = true, onClose, children }: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !active) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    dialog.querySelector<HTMLElement>('[data-dialog-focus]')?.focus();

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, [active]);

  return (
    <dialog
      ref={dialogRef}
      className={`modal-backdrop ${className}`}
      aria-labelledby={labelledBy}
      aria-hidden={active ? undefined : true}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {children}
    </dialog>
  );
}
