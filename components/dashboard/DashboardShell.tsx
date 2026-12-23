"use client";

import { useEffect, useRef, useState } from "react";
import { Suspense } from "react";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

interface DashboardShellProps {
  children: React.ReactNode;
}

export default function DashboardShell({ children }: DashboardShellProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const mobileNavigationRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = mobileNavigationRef.current;
    if (!dialog) return;

    if (mobileNavigationOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileNavigationOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileNavigationOpen]);

  return (
    <div className="min-h-screen bg-slate-50 font-dashboard">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-white px-4 py-3 text-slate-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-blue-600"
      >
        Skip to content
      </a>

      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden border-r border-slate-200 bg-white transition-[width] duration-200 lg:block ${
          sidebarCollapsed ? "w-[72px]" : "w-64"
        }`}
      >
        <Suspense fallback={<div className="h-full bg-white" aria-hidden="true" />}>
          <DashboardSidebar
            collapsed={sidebarCollapsed}
            onToggleCollapsed={() =>
              setSidebarCollapsed((isCollapsed) => !isCollapsed)
            }
          />
        </Suspense>
      </aside>

      <dialog
        ref={mobileNavigationRef}
        id="mobile-navigation"
        aria-label="Main navigation"
        onCancel={(event) => {
          event.preventDefault();
          setMobileNavigationOpen(false);
        }}
        onClose={() => setMobileNavigationOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setMobileNavigationOpen(false);
          }
        }}
        className="fixed inset-y-0 left-0 m-0 h-full max-h-none w-[min(18rem,85vw)] max-w-none border-0 bg-white p-0 shadow-2xl backdrop:bg-slate-950/40 lg:hidden"
      >
        <Suspense fallback={<div className="h-full bg-white" aria-hidden="true" />}>
          <DashboardSidebar
            onClose={() => setMobileNavigationOpen(false)}
            onNavigate={() => setMobileNavigationOpen(false)}
          />
        </Suspense>
      </dialog>

      <div
        className={`min-h-screen transition-[padding] duration-200 ${
          sidebarCollapsed ? "lg:pl-[72px]" : "lg:pl-64"
        }`}
      >
        <Suspense fallback={<header className="h-[72px] border-b bg-white" />}>
          <DashboardHeader
            onMenuClick={() => setMobileNavigationOpen(true)}
            mobileMenuOpen={mobileNavigationOpen}
          />
        </Suspense>

        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-[1600px] p-4 pb-8 outline-none sm:p-6 lg:p-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
