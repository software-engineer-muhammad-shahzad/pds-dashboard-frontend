import { LogoutButton, ProfileMenu } from "@/features/auth";
import { AdminShell } from "@/shared/components/admin-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminShell
      sidebarFooter={<LogoutButton className="text-white/70 hover:bg-white/10 hover:text-white" />}
      navbarActions={<ProfileMenu />}
    >
      {children}
    </AdminShell>
  );
}
