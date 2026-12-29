"use client";

import { useRef, type ReactNode } from "react";
import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";

type Props = {
  children: ReactNode;
  sidebarFooter: ReactNode;
  navbarActions: ReactNode;
};

export function AdminShell({ children, sidebarFooter, navbarActions }: Props) {
  // A native dialog gives the mobile menu focus trapping and Escape to close.
  const drawer = useRef<HTMLDialogElement>(null);
  const closeDrawer = () => drawer.current?.close();

  return (
    <div className="flex-1 lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">
        <Sidebar footer={sidebarFooter} />
      </aside>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(event) => event.target === event.currentTarget && closeDrawer()}
        className="m-0 h-dvh max-h-none w-64 bg-transparent backdrop:bg-black/50 lg:hidden"
      >
        <Sidebar footer={sidebarFooter} onNavigate={closeDrawer} />
      </dialog>

      <Navbar actions={navbarActions} onMenuClick={() => drawer.current?.showModal()} />
      <main className="-mt-19 pb-16">{children}</main>
    </div>
  );
}
