import type { ReactNode } from "react";
import { AdminSidebar, adminNavItems } from "./_components/admin-sidebar";
export const metadata = { title: "Admin • Lex Quiz" };
export default function AdminLayout({ children }:{ children:ReactNode }) {
  return (
    <div className="flex min-h-dvh bg-slate-50 text-slate-900">
      <AdminSidebar items={adminNavItems} />
      <div className="flex-1">{children}</div>
    </div>
  );
}
