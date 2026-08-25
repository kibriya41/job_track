"use client";

import { Settings, User, Bell, Shield, Palette } from "lucide-react";

const SECTIONS = [
  { icon: User, label: "Profile & Account", desc: "Update your name, email, and profile picture.", color: "text-purple-400", bg: "bg-purple-950/40", border: "border-purple-500/20" },
  { icon: Bell, label: "Notifications", desc: "Configure follow-up reminders and email alerts.", color: "text-yellow-400", bg: "bg-yellow-950/30", border: "border-yellow-500/20" },
  { icon: Shield, label: "Privacy & Security", desc: "Manage your password and session settings.", color: "text-green-400", bg: "bg-green-950/30", border: "border-green-500/20" },
  { icon: Palette, label: "Appearance", desc: "Choose your theme and display preferences.", color: "text-blue-400", bg: "bg-blue-950/30", border: "border-blue-500/20" },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-gray-400" />
          Settings
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Manage your account, notifications, and preferences.
        </p>
      </header>

      {/* Settings Sections Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {SECTIONS.map((s) => {
          const Icon = s.icon;
          return (
            <button
              key={s.label}
              className="rounded-2xl bg-[#0d1424] border border-[#1a2336] p-5 text-left hover:border-gray-600 hover:bg-[#111826] transition-all duration-200 group"
            >
              <div className={`w-10 h-10 rounded-xl ${s.bg} border ${s.border} flex items-center justify-center mb-4`}>
                <Icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div className="text-sm font-semibold text-white mb-1 group-hover:text-purple-200 transition">{s.label}</div>
              <div className="text-xs text-gray-400">{s.desc}</div>
            </button>
          );
        })}
      </div>

      {/* Coming Soon */}
      <div className="rounded-2xl bg-[#0d1424] border border-[#1a2336] p-8 text-center">
        <Settings className="w-8 h-8 text-gray-600 mx-auto mb-2" />
        <p className="text-xs text-gray-500">Full settings panel coming soon.</p>
      </div>
    </div>
  );
}
