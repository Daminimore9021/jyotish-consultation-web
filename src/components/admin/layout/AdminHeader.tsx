"use client";

import Link from "next/link";
import { Bell, Shield, Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AdminHeader({ onOpenMobileMenu }: { onOpenMobileMenu?: () => void }) {
  const { astrologer } = useAuth();

  return (
    <header className="h-16 bg-[var(--card)] border-b border-[var(--line)] flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 text-[var(--ink)] gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        {onOpenMobileMenu && (
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="md:hidden w-9 h-9 rounded-full bg-[var(--surface-alt)] border border-[var(--line)] flex items-center justify-center text-[var(--ink)] shrink-0 cursor-pointer"
            aria-label="Open Admin Menu"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <span className="astro-pill text-[12px] font-utility font-medium bg-[var(--surface-alt)] inline-flex items-center gap-2 truncate">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              astrologer.availability === "online"
                ? "bg-[#2cb459]"
                : astrologer.availability === "offline"
                ? "bg-[#8b7358]"
                : "bg-[#c97812]"
            }`}
          />
          <span className="truncate">
            {astrologer.name}: <strong className="capitalize">{astrologer.availability}</strong>
          </span>
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Link
          href="/admin/consultations"
          className="w-9 h-9 rounded-full bg-[var(--surface-alt)] border border-[var(--line)] flex items-center justify-center text-[var(--ink)] hover:bg-[#f7ee7a]"
          aria-label="Admin notifications and tickets"
        >
          <Bell className="w-4 h-4" />
        </Link>

        <div className="astro-pill hidden sm:inline-flex items-center gap-2 !py-1.5 !px-3 text-[13px] font-medium">
          <Shield className="w-4 h-4 text-[var(--accent-saffron)]" />
          <span>Super Admin</span>
        </div>
      </div>
    </header>
  );
}
