"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, UserRound } from "lucide-react";

import LogoutButton from "@/components/dashboard/LogoutButton";

const routeNames: Record<string, string> = {
  doctors: "Doctors",
  patients: "Patients",
  profile: "My Profile",
};

interface DashboardHeaderProps {
  onMenuClick?: () => void;
  mobileMenuOpen?: boolean;
}

export default function DashboardHeader({
  onMenuClick,
  mobileMenuOpen = false,
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const firstSegment = pathname.split("/").filter(Boolean)[0];
  const currentPage = firstSegment
    ? (routeNames[firstSegment] ?? "Dashboard")
    : "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation"
          aria-controls="mobile-navigation"
          aria-expanded={mobileMenuOpen}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 lg:hidden"
        >
          <Menu size={20} aria-hidden="true" />
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            {currentPage}
          </h1>
          <div className="mt-0.5 hidden items-center gap-2 text-xs text-slate-500 sm:flex">
            <span>CareGuide</span>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-blue-700">{currentPage}</span>
          </div>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Link
          href="/profile"
          aria-label="Go to my profile"
          aria-current={currentPage === "My Profile" ? "page" : undefined}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 sm:px-4"
        >
          <UserRound size={18} aria-hidden="true" />
          <span className="hidden sm:inline">My Profile</span>
        </Link>
        <LogoutButton />
      </div>
    </header>
  );
}
