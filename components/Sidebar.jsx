"use client";

import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { signOut } from "@/lib/auth-client";
import { 
  LayoutDashboard, 
  Briefcase, 
  CheckSquare, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronDown,
  ArrowLeft
} from "lucide-react";

export default function Sidebar({ user = { name: "Amit Hasan", email: "amit@example.com" } }) {
  const router = useRouter();
  const pathname = usePathname();

  async function handleSignOut() {
    try {
      await signOut();
    } catch (e) {
      // fallback
    }
    router.push("/login");
  }

  const navItems = [
    { label: "Dashboard",    href: "/dashboard",              icon: LayoutDashboard },
    { label: "Applications", href: "/dashboard/applications",  icon: Briefcase },
    { label: "Follow-ups",   href: "/dashboard/followups",    icon: CheckSquare },
    { label: "Statistics",   href: "/dashboard/statistics",   icon: BarChart3 },
    { label: "Settings",     href: "/dashboard/settings",     icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[#0d121f] border-r border-[#1a2336] text-gray-300 px-4 py-6 shrink-0 min-h-screen justify-between">
      <div>
        {/* Top Logo & Back to Home */}
        <div className="flex items-center justify-between px-2 mb-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform">
              <Briefcase className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-lg font-bold text-white tracking-tight">
              JobTrack
            </span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-1 text-[11px] font-semibold text-gray-400 hover:text-purple-400 px-2 py-1 rounded-lg hover:bg-[#151c2e] transition"
            title="Back to Home"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-purple-950/60 text-purple-200 border border-purple-500/30 shadow-md shadow-purple-950/40"
                    : "text-gray-400 hover:text-gray-100 hover:bg-[#151c2e]"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-purple-400" : "text-gray-400"}`} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile & Sign out */}
      <div className="space-y-4 pt-4 border-t border-[#1a2336]">
        {/* User Card */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#131a2a] border border-[#1e293b]/60">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {user?.name ? user.name[0].toUpperCase() : "A"}
            </div>
            <div className="overflow-hidden text-left">
              <div className="text-xs font-semibold text-white truncate">
                {user?.name || "Amit Hasan"}
              </div>
              <div className="text-[11px] text-gray-400 truncate">
                {user?.email || "amit@example.com"}
              </div>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        </div>

        {/* Logout Button */}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-950/20 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

