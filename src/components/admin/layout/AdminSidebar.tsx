"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, Users, UserCheck, PhoneCall, 
  MoonStar, FileText, ShoppingBag, Megaphone, 
  LifeBuoy, BarChart3, Settings, LogOut 
} from "lucide-react";

const navGroups = [
  {
    title: "Main",
    items: [
      { name: "Overview", href: "/admin", icon: LayoutDashboard },
    ]
  },
  {
    title: "Platform",
    items: [
      { name: "User Management", href: "/admin/users", icon: Users },
      { name: "Astrologers", href: "/admin/astrologers", icon: UserCheck },
      { name: "Consultations", href: "/admin/consultations", icon: PhoneCall },
      { name: "Astrology", href: "/admin/astrology", icon: MoonStar },
    ]
  },
  {
    title: "Business",
    items: [
      { name: "Commerce", href: "/admin/commerce", icon: ShoppingBag },
      { name: "Content", href: "/admin/content", icon: FileText },
      { name: "Marketing", href: "/admin/marketing", icon: Megaphone },
      { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    ]
  },
  {
    title: "System",
    items: [
      { name: "Support", href: "/admin/support", icon: LifeBuoy },
      { name: "Settings", href: "/admin/settings", icon: Settings },
    ]
  }
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-[#0B1020] flex flex-col h-screen fixed top-0 left-0 border-r border-white/5 z-50 overflow-y-auto hide-scrollbar text-slate-300">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-indigo-500/20 flex items-center justify-center border border-indigo-500/50">
            <MoonStar className="w-3 h-3 text-indigo-400" />
          </div>
          <span className="font-serif text-lg font-medium text-white tracking-wide">
            Astro<span className="text-indigo-400">Admin</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-4 space-y-8">
        {navGroups.map((group) => (
          <div key={group.title}>
            <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-3 px-2">
              {group.title}
            </div>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors group",
                      isActive 
                        ? "bg-indigo-500/10 text-indigo-400" 
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <item.icon className={cn("w-4 h-4", isActive ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300")} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Profile */}
      <div className="p-4 border-t border-white/10 shrink-0">
        <button className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-white/5 transition-colors text-left group">
          <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 overflow-hidden">
            <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Admin" alt="Admin" className="w-full h-full" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-white truncate">Super Admin</div>
            <div className="text-xs text-slate-500 truncate">admin@astro.os</div>
          </div>
          <LogOut className="w-4 h-4 text-slate-500 group-hover:text-red-400 transition-colors shrink-0" />
        </button>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </aside>
  );
}
