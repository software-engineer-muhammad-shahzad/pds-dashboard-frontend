"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ConfirmDialog } from "@/shared/components/confirm-dialog";

export function LogoutButton({ className }: { className?: string }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);

  // No session exists yet. End it here once authentication is added.
  function logout() {
    setConfirming(false);
    // Also closes the mobile menu if the button was used from there.
    document.querySelectorAll("dialog[open]").forEach((dialog) => (dialog as HTMLDialogElement).close());
    router.push("/login");
  }

  return (
    <>
      <button type="button" onClick={() => setConfirming(true)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold ${className ?? ""}`}>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
        >
          <path d="M15 4h4v16h-4M10 8l-4 4 4 4m-4-4h10" />
        </svg>
        Log out
      </button>
      {confirming && (
        <ConfirmDialog
          title="Log out?"
          message="Are you sure you want to log out of PDS Global Admin?"
          confirmLabel="Yes, log out"
          onConfirm={logout}
          onCancel={() => setConfirming(false)}
        />
      )}
    </>
  );
}
