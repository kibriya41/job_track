"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { 
  Briefcase, 
  Calendar, 
  LayoutDashboard, 
  Menu, 
  X, 
  Sparkles, 
  Info,
  Home
} from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [customAvatar, setCustomAvatar] = useState("");
  const [customName, setCustomName] = useState("");

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Check locally saved profile if user updated it
  useEffect(() => {
    try {
      const cached = localStorage.getItem("user_custom_profile");
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.avatarUrl) setCustomAvatar(parsed.avatarUrl);
        if (parsed.name) setCustomName(parsed.name);
      }
    } catch (_) {}
  }, [pathname]);

  // Hide Navbar completely on any dashboard page
  if (pathname.startsWith("/dashboard")) {
    return null;
  }

  const user = session?.user;
  const displayName = customName || user?.name || "Amit Hasan";
  const avatarSrc = customAvatar || user?.image;
  const userInitial = displayName ? displayName.charAt(0).toUpperCase() : "U";

  const isHomeActive = pathname === "/";
  const isCalendarActive = pathname === "/calendar";
  const isAboutActive = pathname === "/about";
  const isProfileActive = pathname === "/profile";

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#090d16]/90 border-b border-[#1a2336]/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-purple-600/30 group-hover:scale-105 transition-transform duration-200">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white tracking-tight">
                JobTrack
              </span>
            </Link>
          </div>

          {/* Center Links: Home, Calendar, About us */}
          <nav className="hidden md:flex items-center gap-1.5 bg-[#0f1524]/60 border border-[#1a2336] px-3 py-1 rounded-2xl">
            <Link
              href="/"
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isHomeActive 
                  ? "text-purple-300 bg-purple-950/70 border border-purple-800/40 shadow-sm" 
                  : "text-gray-400 hover:text-gray-100 hover:bg-[#141b2d]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/calendar"
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isCalendarActive 
                  ? "text-purple-300 bg-purple-950/70 border border-purple-800/40 shadow-sm" 
                  : "text-gray-400 hover:text-gray-100 hover:bg-[#141b2d]"
              }`}
            >
              Calendar
            </Link>
            <Link
              href="/about"
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                isAboutActive 
                  ? "text-purple-300 bg-purple-950/70 border border-purple-800/40 shadow-sm" 
                  : "text-gray-400 hover:text-gray-100 hover:bg-[#141b2d]"
              }`}
            >
              About us
            </Link>
          </nav>

          {/* Right-Side Items: Dashboard button + Profile Icon (Direct redirect to /profile) */}
          <div className="flex items-center gap-3">
            {/* Dashboard Link/Button */}
            <Link
              href="/dashboard"
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#141b2d] hover:bg-[#1b243b] text-gray-200 hover:text-white border border-[#1d273c] text-xs font-semibold rounded-xl transition-all duration-200"
            >
              <LayoutDashboard className="w-4 h-4 text-purple-400" />
              <span>Dashboard</span>
            </Link>

            {/* Profile Avatar Icon -> Direct link to /profile (No dropdown) */}
            <Link
              href="/profile"
              className={`relative flex items-center justify-center p-0.5 rounded-full border-2 transition-all duration-200 group focus:outline-none ${
                isProfileActive
                  ? "border-purple-400 shadow-md shadow-purple-600/40"
                  : "border-purple-600/40 hover:border-purple-400 hover:scale-105"
              }`}
              title="View Profile"
              aria-label="User Profile"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md overflow-hidden">
                {avatarSrc ? (
                  <img
                    src={avatarSrc}
                    alt={displayName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  userInitial
                )}
              </div>
            </Link>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-[#141b2d] transition"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#1a2336] bg-[#090d16] px-4 pt-3 pb-5 space-y-3 animate-in slide-in-from-top duration-200">
          <nav className="space-y-1 text-xs font-medium">
            <Link
              href="/"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                isHomeActive ? "bg-purple-950/60 text-purple-200 font-semibold" : "text-gray-300 hover:text-white hover:bg-[#141b2d]"
              }`}
            >
              <Home className="w-4 h-4 text-purple-400" />
              <span>Home</span>
            </Link>
            <Link
              href="/calendar"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                isCalendarActive ? "bg-purple-950/60 text-purple-200 font-semibold" : "text-gray-300 hover:text-white hover:bg-[#141b2d]"
              }`}
            >
              <Calendar className="w-4 h-4 text-purple-400" />
              <span>Calendar</span>
            </Link>
            <Link
              href="/about"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                isAboutActive ? "bg-purple-950/60 text-purple-200 font-semibold" : "text-gray-300 hover:text-white hover:bg-[#141b2d]"
              }`}
            >
              <Info className="w-4 h-4 text-purple-400" />
              <span>About us</span>
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-gray-300 hover:text-white hover:bg-[#141b2d] transition"
            >
              <LayoutDashboard className="w-4 h-4 text-purple-400" />
              <span>Dashboard</span>
            </Link>
            <Link
              href="/profile"
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl transition ${
                isProfileActive ? "bg-purple-950/60 text-purple-200 font-semibold" : "text-gray-300 hover:text-white hover:bg-[#141b2d]"
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-purple-600 text-[10px] text-white flex items-center justify-center font-bold">
                {userInitial}
              </div>
              <span>My Profile (/profile)</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
