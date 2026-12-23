"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  CircleUserRound,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Doctors", href: "/doctors", icon: Stethoscope },
  { label: "Patients", href: "/patients", icon: Users },
  { label: "My Profile", href: "/profile", icon: CircleUserRound },
];

interface DashboardSidebarProps {
  collapsed?: boolean;
  onToggleCollapsed?: () => void;
  onClose?: () => void;
  onNavigate?: () => void;
}

export default function DashboardSidebar({
  collapsed = false,
  onToggleCollapsed,
  onClose,
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-white">
      <div
        className={`flex h-[76px] shrink-0 items-center border-b border-slate-200 ${
          collapsed && !onClose ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <Link
          href="/"
          onClick={onNavigate}
          aria-label="CareGuide dashboard"
          title={collapsed && !onClose ? "CareGuide" : undefined}
          className={`flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
            collapsed && !onClose ? "justify-center" : ""
          }`}
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
            <Activity size={21} strokeWidth={2.4} aria-hidden="true" />
          </span>
          {(!collapsed || onClose) && (
            <span className="min-w-0">
              <span className="block truncate text-base font-bold tracking-tight text-slate-900">
                Care<span className="text-blue-600">Guide</span>
              </span>
              <span className="mt-0.5 block text-xs text-slate-500">
                Healthcare admin
              </span>
            </span>
          )}
        </Link>

        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex size-11 shrink-0 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <X size={20} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3 py-5">
        {onToggleCollapsed ? (
          <button
            type="button"
            onClick={onToggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : undefined}
            className={`mb-4 flex min-h-11 w-full items-center rounded-xl text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              collapsed ? "justify-center" : "gap-3 px-3"
            }`}
          >
            {collapsed ? (
              <PanelLeftOpen size={19} aria-hidden="true" />
            ) : (
              <>
                <PanelLeftClose size={19} aria-hidden="true" />
                <span>Collapse sidebar</span>
              </>
            )}
          </button>
        ) : null}

        <div className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                aria-label={collapsed && !onClose ? item.label : undefined}
                title={collapsed && !onClose ? item.label : undefined}
                className={`relative flex min-h-11 items-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
                  collapsed && !onClose
                    ? "justify-center px-2"
                    : "gap-3 px-3"
                } ${
                  isActive
                    ? "bg-blue-50 text-blue-700 before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r-full before:bg-blue-600"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.2 : 1.8}
                  aria-hidden="true"
                />
                {(!collapsed || onClose) && <span>{item.label}</span>}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
