"use client";

import { useId } from "react";
import { createPortal } from "react-dom";

type Props = {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
};

// Module-level so that React calls it once, when the dialog is added.
function openAsModal(dialog: HTMLDialogElement | null) {
  dialog?.showModal();
}

/**
 * Render only while a confirmation is needed. It is portalled to <body> so that
 * a menu closing around the trigger cannot hide it.
 */
export function ConfirmDialog({ title, message, confirmLabel, onConfirm, onCancel }: Props) {
  const titleId = useId();

  return createPortal(
    <dialog
      ref={openAsModal}
      aria-labelledby={titleId}
      onClose={onCancel}
      onClick={(event) => event.target === event.currentTarget && onCancel()}
      className="card m-auto w-[calc(100%-2rem)] max-w-sm p-0 text-foreground backdrop:bg-navy/60 backdrop:backdrop-blur-sm"
    >
      <div className="space-y-2 p-6">
        <h2 id={titleId} className="text-xl font-bold">{title}</h2>
        <p className="text-sm text-muted">{message}</p>
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            autoFocus
            onClick={onCancel}
            className="cursor-pointer rounded-full border border-border px-5 py-2.5 text-sm font-semibold hover:bg-background"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
}
