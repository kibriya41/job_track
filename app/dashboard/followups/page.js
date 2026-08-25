"use client";

import { useEffect, useState, useMemo } from "react";
import { CheckSquare, Clock, AlertCircle, ExternalLink, Calendar, Plus, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { fetchAllApplications, saveStoredApplications } from "@/lib/data-store";
import { syncApplicationReminder } from "@/lib/calendar-sync";

export default function FollowupsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const apps = await fetchAllApplications();
      setApplications(apps);
      setLoading(false);
    })();

    const handleUpdate = (e) => {
      if (e.detail && Array.isArray(e.detail)) setApplications(e.detail);
    };
    window.addEventListener("applications_data_updated", handleUpdate);
    return () => window.removeEventListener("applications_data_updated", handleUpdate);
  }, []);

  const todayStr = new Date().toISOString().slice(0, 10);

  // Group applications into Overdue, Today, Tomorrow, Upcoming, and Completed
  const followupsList = useMemo(() => {
    const list = [];
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().slice(0, 10);

    for (const app of applications) {
      const followDate = app.nextFollowUpDate || app.reminderDate;
      const status = (app.applicationStatus || "").toLowerCase();

      if (followDate && followDate !== "—") {
        const d = new Date(followDate);
        if (!isNaN(d.getTime())) {
          const dateStr = d.toISOString().slice(0, 10);
          let group = "Upcoming";
          let urgent = false;

          if (dateStr < todayStr && status !== "rejected" && status !== "offer") {
            group = "Overdue";
            urgent = true;
          } else if (dateStr === todayStr) {
            group = "Today";
            urgent = true;
          } else if (dateStr === tomorrowStr) {
            group = "Tomorrow";
            urgent = false;
          }

          list.push({
            app,
            dateStr,
            displayDate: followDate,
            group,
            urgent,
            reminderNote: app.reminderNote || `Follow up with ${app.companyName}`,
          });
        }
      }
    }

    return list.sort((a, b) => new Date(a.dateStr).getTime() - new Date(b.dateStr).getTime());
  }, [applications, todayStr]);

  const overdueCount = followupsList.filter((f) => f.group === "Overdue").length;
  const todayCount = followupsList.filter((f) => f.group === "Today").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-yellow-400" />
            Follow-up Reminders & Deadlines
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Dynamic follow-up schedule calculated live from your job applications.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/calendar"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#141b2d] border border-[#1d273c] text-xs font-semibold text-gray-300 hover:text-white transition"
          >
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            <span>Interactive Calendar</span>
          </Link>
          <Link
            href="/dashboard/applications"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-semibold text-white transition shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Role</span>
          </Link>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] text-gray-400 uppercase font-semibold">Total Follow-ups</span>
          <div className="text-xl font-bold text-white font-display">{followupsList.length}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] text-rose-400 uppercase font-semibold">Overdue</span>
          <div className="text-xl font-bold text-rose-400 font-display">{overdueCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] text-amber-400 uppercase font-semibold">Due Today</span>
          <div className="text-xl font-bold text-amber-400 font-display">{todayCount}</div>
        </div>
        <div className="p-4 rounded-2xl bg-[#0f1524] border border-[#1a2336] space-y-1">
          <span className="text-[11px] text-purple-300 uppercase font-semibold">Upcoming</span>
          <div className="text-xl font-bold text-purple-300 font-display">
            {followupsList.length - overdueCount - todayCount}
          </div>
        </div>
      </div>

      {/* Dynamic List */}
      <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] overflow-hidden shadow-2xl">
        <div className="px-6 py-4 border-b border-[#1a2336] flex items-center justify-between bg-[#0f1524]/60">
          <span className="text-sm font-bold text-white">Actionable Follow-up Pipeline</span>
          <span className="text-xs text-gray-400">{followupsList.length} Active Records</span>
        </div>

        {followupsList.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <h3 className="text-sm font-bold text-white">All caught up!</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              No pending follow-ups or notice reminders scheduled.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#1a2336]">
            {followupsList.map((item, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 hover:bg-[#111726] transition">
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${
                    item.urgent ? "bg-rose-950/50 border border-rose-500/40" : "bg-amber-950/40 border border-amber-500/30"
                  }`}>
                    {item.urgent ? (
                      <AlertCircle className="w-5 h-5 text-rose-400 animate-pulse" />
                    ) : (
                      <Clock className="w-5 h-5 text-amber-400" />
                    )}
                  </div>
                  
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white truncate">{item.app.companyName}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        item.group === "Overdue" ? "bg-rose-950 text-rose-300 border border-rose-800/40" :
                        item.group === "Today" ? "bg-amber-950 text-amber-300 border border-amber-800/40" :
                        "bg-purple-950 text-purple-300 border border-purple-800/40"
                      }`}>
                        {item.group}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 truncate">{item.app.jobTitle} • {item.reminderNote}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="text-right">
                    <div className={`text-xs font-bold ${item.urgent ? "text-rose-400" : "text-amber-400"}`}>
                      {item.displayDate}
                    </div>
                    <div className="text-[11px] text-gray-500">{item.app.applicationStatus}</div>
                  </div>

                  <Link
                    href={`/dashboard/job/${item.app._id}`}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#141b2d] hover:bg-[#1c263d] text-purple-400 hover:text-purple-300 text-xs font-semibold border border-[#1d273c] transition"
                  >
                    <span>View Role</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
