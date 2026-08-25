"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import { EMPTY_APPLICATION } from "@/lib/constants";
import { 
  getStoredApplications, 
  saveStoredApplications, 
  fetchAllApplications,
  calculateApplicationMetrics 
} from "@/lib/data-store";
import { syncApplicationReminder, removeApplicationReminder } from "@/lib/calendar-sync";
import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import ApplicationTable from "@/components/ApplicationTable";
import ApplicationModal from "@/components/ApplicationModal";
import FollowUpsWidget from "@/components/FollowUpsWidget";
import QuickStatsWidget from "@/components/QuickStatsWidget";

import { 
  Briefcase, 
  Clock, 
  Users, 
  Gift, 
  XCircle, 
  Plus, 
  Search, 
  Bell,
  CheckCircle2
} from "lucide-react";

export default function DashboardPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toastMessage, setToastMessage] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await fetchAllApplications();
      setApplications(data);
      setLoading(false);
    })();

    const handleUpdate = (e) => {
      if (e.detail && Array.isArray(e.detail)) setApplications(e.detail);
    };
    window.addEventListener("applications_data_updated", handleUpdate);
    return () => window.removeEventListener("applications_data_updated", handleUpdate);
  }, []);

  async function load() {
    try {
      const data = await api.list();
      if (Array.isArray(data) && data.length > 0) {
        setApplications(data);
      }
    } catch (err) {
      // Keep demo applications if backend call fails or is empty
    }
  }

  const filtered = useMemo(() => {
    return applications.filter((app) => {
      const matchesStatus = statusFilter === "All" || app.applicationStatus === statusFilter;
      const matchesPlatform = platformFilter === "All" || app.platform === platformFilter;
      const q = searchQuery.toLowerCase();
      const matchesQuery =
        !q ||
        (app.companyName && app.companyName.toLowerCase().includes(q)) ||
        (app.jobTitle && app.jobTitle.toLowerCase().includes(q)) ||
        (app.recruiterName && app.recruiterName.toLowerCase().includes(q));

      return matchesStatus && matchesPlatform && matchesQuery;
    });
  }, [applications, statusFilter, platformFilter, searchQuery]);

  function openAdd() {
    setEditing(EMPTY_APPLICATION);
    setModalOpen(true);
  }

  function openEdit(app) {
    setEditing(app);
    setModalOpen(true);
  }

  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  }

  async function handleSave(form) {
    try {
      let savedApp = form;
      if (form._id && !form._id.startsWith("demo-")) {
        const updated = await api.update(form._id, form);
        savedApp = updated || form;
        setApplications((apps) => apps.map((a) => (a._id === form._id ? savedApp : a)));
      } else {
        const newApp = { ...form, _id: form._id || `local-${Date.now()}` };
        try {
          const created = await api.create(form);
          if (created && created._id) newApp._id = created._id;
        } catch (e) {}
        savedApp = newApp;
        setApplications((apps) => [savedApp, ...apps]);
      }

      // Automatically sync reminder date and note with Calendar
      syncApplicationReminder(savedApp);

      if (savedApp.reminderDate) {
        showToast(`Application saved & reminder scheduled for ${savedApp.reminderDate.slice(0, 10)} on your calendar!`);
      } else {
        showToast("Application saved successfully!");
      }
    } catch (e) {
      setError("Failed to save application.");
    }
    setModalOpen(false);
  }

  async function handleDelete(app) {
    if (!confirm(`Delete the application for ${app.companyName}?`)) return;
    try {
      if (!app._id.startsWith("demo-") && !app._id.startsWith("local-")) {
        await api.remove(app._id);
      }
    } catch (e) {}
    
    // Remove synced calendar reminder
    removeApplicationReminder(app._id);
    setApplications((apps) => apps.filter((a) => a._id !== app._id));
    showToast(`Deleted ${app.companyName} and removed any synced calendar events.`);
  }

  const metrics = useMemo(() => calculateApplicationMetrics(applications), [applications]);

  // Compute dynamic follow-ups items for widget
  const dynamicFollowUps = useMemo(() => {
    const todayStr = new Date().toISOString().slice(0, 10);
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().slice(0, 10);

    const items = [];
    for (const app of applications) {
      const followDate = app.nextFollowUpDate || app.reminderDate;
      const status = (app.applicationStatus || "").toLowerCase();
      if (followDate && followDate !== "—") {
        const d = new Date(followDate);
        if (!isNaN(d.getTime())) {
          const dateStr = d.toISOString().slice(0, 10);
          let group = "Upcoming";
          let overdue = false;
          if (dateStr < todayStr && status !== "rejected" && status !== "offer") {
            group = "Overdue";
            overdue = true;
          } else if (dateStr === todayStr) {
            group = "Today";
          } else if (dateStr === tomorrowStr) {
            group = "Tomorrow";
          }
          items.push({
            group,
            company: app.companyName,
            role: app.jobTitle,
            date: followDate,
            status: overdue ? "overdue" : "normal",
          });
        }
      }
    }
    return items.slice(0, 5);
  }, [applications]);

  // Compute dynamic stats for QuickStatsWidget
  const dynamicQuickStats = useMemo(() => ({
    thisMonth: metrics.thisMonthCount,
    responseReceived: metrics.responseReceivedCount,
    pendingAssignments: metrics.assignments,
    followUpsDue: metrics.followUpsDueCount,
    overdueFollowUps: metrics.overdueFollowUpsCount,
    responseRate: metrics.responseRate,
  }), [metrics]);

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#0d1424] border border-purple-500/40 text-purple-200 text-xs font-semibold rounded-2xl shadow-2xl shadow-purple-950 animate-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Bar */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 bg-purple-950/40 border border-purple-800/40 px-2.5 py-1 rounded-lg transition"
            >
              ← Back to Home
            </a>
          </div>
          <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
            JobTrack Command Center <span className="animate-bounce inline-block">🚀</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            {applications.length} applications tracked • Live pipeline statistics.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search shortcut input */}
          <div className="relative hidden sm:block w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything..."
              className="w-full bg-[#111726] border border-[#1a2336] text-xs text-white placeholder-gray-500 rounded-xl pl-9 pr-12 py-2.5 focus:outline-none focus:border-purple-500 transition"
            />
          </div>

          {/* Add Application Button */}
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-purple-600/30 transition-all duration-200 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Application</span>
          </button>
        </div>
      </header>

      {/* Top 5 Metric Stat Cards with dynamic data */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        <StatCard
          icon={Briefcase}
          label="Total Applications"
          value={metrics.total.toString()}
          subtitle="All time"
          colorTheme="purple"
          sparklinePath="M0 24 Q 25 18, 40 26 T 70 15 T 100 20"
        />
        <StatCard
          icon={Clock}
          label="Waiting for Response"
          value={metrics.waiting.toString()}
          subtitle={`${metrics.total > 0 ? ((metrics.waiting / metrics.total) * 100).toFixed(1) : 0}% of total`}
          colorTheme="yellow"
          sparklinePath="M0 22 Q 25 28, 50 16 T 75 24 T 100 15"
        />
        <StatCard
          icon={Users}
          label="Interviews"
          value={metrics.interviews.toString()}
          subtitle={`${metrics.total > 0 ? ((metrics.interviews / metrics.total) * 100).toFixed(1) : 0}% of total`}
          colorTheme="green"
          sparklinePath="M0 26 Q 30 15, 60 25 T 100 18"
        />
        <StatCard
          icon={Gift}
          label="Offers"
          value={metrics.offers.toString()}
          subtitle={`${metrics.total > 0 ? ((metrics.offers / metrics.total) * 100).toFixed(1) : 0}% of total`}
          colorTheme="blue"
          sparklinePath="M0 22 Q 25 26, 50 18 T 100 24"
        />
        <StatCard
          icon={XCircle}
          label="Rejected"
          value={metrics.rejected.toString()}
          subtitle={`${metrics.total > 0 ? ((metrics.rejected / metrics.total) * 100).toFixed(1) : 0}% of total`}
          colorTheme="red"
          sparklinePath="M0 20 Q 25 28, 50 21 T 100 26"
        />
      </section>

      {/* Main Grid: Applications Table + Side Widgets */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left Column: Recent Applications Table */}
        <div className="lg:col-span-2">
          <ApplicationTable
            applications={filtered}
            onEdit={openEdit}
            onDelete={handleDelete}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            platformFilter={platformFilter}
            onPlatformFilterChange={setPlatformFilter}
          />
        </div>

        {/* Right Column: Side Widgets */}
        <div className="space-y-6">
          <FollowUpsWidget items={dynamicFollowUps} />
          <QuickStatsWidget stats={dynamicQuickStats} />
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-4 border-t border-[#1a2336] flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-3">
        <div>© 2026 JobTrack. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <a href="#privacy" className="hover:text-gray-300 transition">Privacy Policy</a>
          <a href="#terms" className="hover:text-gray-300 transition">Terms of Service</a>
          <a href="#contact" className="hover:text-gray-300 transition">Contact</a>
        </div>
      </footer>

      {/* Add / Edit Application Modal */}
      {modalOpen && (
        <ApplicationModal
          initial={editing}
          onSave={handleSave}
          onClose={() => setModalOpen(false)}
        />
      )}
    </div>
  );
}


