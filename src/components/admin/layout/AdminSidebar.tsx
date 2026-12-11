"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, UserCheck, PhoneCall, ArrowLeft, X } from "lucide-react";
import { AstroLogo } from "@/components/ui/AstroLogo";

export const ADMIN_NAV_ITEMS = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Single Astrologer", href: "/admin/astrologers", icon: UserCheck },
  { name: "User Management", href: "/admin/users", icon: Users },
  { name: "Sessions, Feedback & Support", href: "/admin/consultations", icon: PhoneCall },
];

export default function AdminSidebar({
  mobileOpen = false,
  onClose,
}: {
  mobileOpen?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();

  const content = (
    <>
      <div className="h-16 flex items-center justify-between px-6 border-b border-[var(--line)] shrink-0">
        <Link href="/admin" onClick={onClose} className="flex items-center gap-2.5">
          <AstroLogo className="w-8 h-8" />
          <div>
            <span className="text-[16px] font-semibold text-[var(--ink)] block leading-tight">
              Jyotish Admin
            </span>
            <span className="font-utility text-[11px] text-[var(--ink-muted)]">Operations Console</span>
          </div>
        </Link>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="md:hidden w-8 h-8 rounded-full bg-[var(--surface-alt)] flex items-center justify-center text-[var(--ink)] cursor-pointer"
            aria-label="Close Admin Menu"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex-1 py-6 px-4 space-y-2">
        <div className="font-utility text-[11px] font-semibold text-[var(--ink-muted)] uppercase tracking-wider px-3 mb-2">
          Single-Astrologer Ops
        </div>
        {ADMIN_NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[14px] font-medium transition-colors",
                isActive
                  ? "bg-[#f7ee7a] text-[#1a1208] font-semibold"
                  : "text-[var(--ink-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--ink)]"
              )}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-[var(--line)]">
        <Link
          href="/"
          onClick={onClose}
          className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--surface-alt)] hover:bg-[#f7ee7a] text-[13px] font-semibold text-[var(--ink)] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to User App</span>
        </Link>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden md:flex w-64 bg-[var(--card)] flex-col h-screen fixed top-0 left-0 border-r border-[var(--line)] z-40 overflow-y-auto text-[var(--ink)]">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div onClick={onClose} className="fixed inset-0 bg-black/50 backdrop-blur-xs" />
          <aside className="relative w-72 max-w-[85vw] bg-[var(--card)] flex flex-col h-full border-r border-[var(--line)] z-10 overflow-y-auto">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
