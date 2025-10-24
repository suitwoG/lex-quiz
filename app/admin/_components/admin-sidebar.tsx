"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { Gauge, Users, Briefcase, Layers, BookOpen, CheckSquare, Settings } from "lucide-react";
function cn(...c:(string|false|null|undefined)[]){return c.filter(Boolean).join(" ");}

export type AdminNavItem = { label:string; href:string; icon:LucideIcon; badge?:string; };
export const adminNavItems: AdminNavItem[] = [
  { label: "Overview", href: "/admin", icon: Gauge },
  { label: "Learners", href: "/admin/learners", icon: Users, badge: "Soon" },
  { label: "Courses", href: "/admin/courses", icon: Briefcase },
  { label: "Modules", href: "/admin/modules", icon: Layers },
  { label: "Lessons", href: "/admin/lessons", icon: BookOpen },
  { label: "Tasks", href: "/admin/tasks", icon: CheckSquare },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminSidebar({ items }:{ items:AdminNavItem[] }) {
  const pathname = usePathname();
  return (
    <aside className="w-60 shrink-0 border-r border-slate-200 bg-white">
      <div className="p-4 text-sm font-bold tracking-wide text-slate-600">Admin</div>
      <nav className="px-2 py-2 space-y-1">
        {items.map(it=>{
          const active = pathname===it.href || pathname?.startsWith(it.href+"/");
          const Icon = it.icon;
          return (
            <Link key={it.href} href={it.href}
              className={cn("group flex items-center gap-2 rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100",
                active && "bg-slate-100 text-slate-900 font-medium")}>
              <Icon className="h-4 w-4" />
              <span className="flex-1">{it.label}</span>
              {it.badge && <span className="ml-auto rounded bg-slate-200 px-1.5 text-[10px] leading-5">{it.badge}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
