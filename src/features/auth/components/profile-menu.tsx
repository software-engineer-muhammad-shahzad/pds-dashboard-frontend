"use client";

import { currentUser } from "../current-user";
import { LogoutButton } from "./logout-button";

function Avatar() {
  return (
    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-deep font-display font-bold text-gold-light">
      {currentUser.name.charAt(0)}
    </span>
  );
}

function UserDetails() {
  return (
    <span className="text-left leading-tight">
      <span className="block text-sm font-semibold">{currentUser.name}</span>
      <span className="block text-xs text-muted">{currentUser.role}</span>
    </span>
  );
}

export function ProfileMenu() {
  // The native popover closes on Escape, on outside clicks and when a modal opens.
  return (
    <>
      <button
        type="button"
        popoverTarget="profile-menu"
        aria-label="User profile"
        className="flex cursor-pointer items-center gap-2 rounded-full p-1 hover:bg-background sm:pr-3"
      >
        <Avatar />
        <span className="hidden sm:block">
          <UserDetails />
        </span>
      </button>

      <div
        id="profile-menu"
        popover="auto"
        className="card fixed inset-auto right-4 top-22 w-60 p-2 text-foreground"
      >
        <div className="flex items-center gap-3 border-b border-border p-2 pb-3">
          <Avatar />
          <UserDetails />
        </div>
        <LogoutButton className="mt-1 text-red-600 hover:bg-red-600/10" />
      </div>
    </>
  );
}
