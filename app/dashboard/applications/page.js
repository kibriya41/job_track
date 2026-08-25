"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  Briefcase, 
  Plus, 
  Search, 
  Filter, 
  ExternalLink, 
  Edit3, 
  Trash2, 
  Clock, 
  MapPin, 
  Globe,
  Building,
  CheckCircle2
} from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";
import { EMPTY_APPLICATION, STATUSES, PLATFORMS } from "@/lib/constants";
import { 
  getStoredApplications, 
  saveStoredApplications, 
  fetchAllApplications 
} from "@/lib/data-store";
import { syncApplicationReminder, removeApplicationReminder } from "@/lib/calendar-sync";
import ApplicationModal from "@/components/ApplicationModal";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [platformFilter, setPlatformFilter] = useState("All");
  const [sortBy, setSortBy] = useState("date-desc");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      const data = await fetchAllApplications();
      setApplications(data);
      setLoading(false);
    })();

    const handleUpdate = (e) => {
      if (e.detail && Array.isArray(e.detail)) {
        setApplications(e.detail);
      }
    };
    window.addEventListener("applications_data_updated", handleUpdate);
    return () => window.removeEventListener("applications_data_updated", handleUpdate);
  }, []);

  function showToast(msg) {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  }

  function openAdd() {
    setEditing(EMPTY_APPLICATION);
    setModalOpen(true);
  }

  function openEdit(app) {
    setEditing(app);
    setModalOpen(true);
  }

  async function handleSave(form) {
    try {
      let saved = form;
      if (form._id && !form._id.startsWith("demo-") && !form._id.startsWith("local-")) {
        const updated = await api.update(form._id, form);
        saved = updated || form;
        const newApps = applications.map((a) => (a._id === form._id ? saved : a));
        setApplications(newApps);
        saveStoredApplications(newApps);
      } else {
        const newApp = { ...form, _id: form._id || `local-${Date.now()}` };
        try {
          const created = await api.create(form);
          if (created && created._id) newApp._id = created._id;
        } catch (_) {}
        saved = newApp;
        const newApps = [saved, ...applications];
        setApplications(newApps);
        saveStoredApplications(newApps);
      }

      syncApplicationReminder(saved);
      showToast("Application successfully updated!");
    } catch (_) {
      showToast("Failed to save application");
    }
    setModalOpen(false);
  }

  async function handleDelete(app) {
    if (!confirm(`Delete application for ${app.companyName}?`)) return;
    try {
      if (!app._id.startsWith("demo-") && !app._id.startsWith("local-")) {
        await api.remove(app._id);
      }
    } catch (_) {}

    removeApplicationReminder(app._id);
    const newApps = applications.filter((a) => a._id !== app._id);
    setApplications(newApps);
    saveStoredApplications(newApps);
    showToast(`Removed application for ${app.companyName}`);
  }

  const filtered = useMemo(() => {
    return applications
      .filter((app) => {
        const matchesStatus = statusFilter === "All" || app.applicationStatus === statusFilter;
        const matchesPlatform = platformFilter === "All" || app.platform === platformFilter;
        const q = searchQuery.toLowerCase();
        const matchesQuery =
          !q ||
          (app.companyName && app.companyName.toLowerCase().includes(q)) ||
          (app.jobTitle && app.jobTitle.toLowerCase().includes(q)) ||
          (app.location && app.location.toLowerCase().includes(q)) ||
          (app.recruiterName && app.recruiterName.toLowerCase().includes(q));

        return matchesStatus && matchesPlatform && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === "company") return (a.companyName || "").localeCompare(b.companyName || "");
        if (sortBy === "status") return (a.applicationStatus || "").localeCompare(b.applicationStatus || "");
        const dateA = new Date(a.dateApplied || 0).getTime();
        const dateB = new Date(b.dateApplied || 0).getTime();
        return sortBy === "date-asc" ? dateA - dateB : dateB - dateA;
      });
  }, [applications, statusFilter, platformFilter, searchQuery, sortBy]);

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 bg-[#0d1424] border border-purple-500/40 text-purple-200 text-xs font-semibold rounded-2xl shadow-2xl animate-in slide-in-from-bottom-3 duration-200">
          <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-purple-400" />
            All Applications ({applications.length})
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Browse, filter, and manage your complete dynamic job search pipeline.
          </p>
        </div>
        
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg shadow-purple-600/30 transition-all duration-200 shrink-0 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Application</span>
        </button>
      </header>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-4 flex flex-col md:flex-row items-center justify-between gap-3 shadow-lg">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company, title, recruiter..."
            className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-purple-500 transition"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#141b2d] border border-[#1d273c] text-xs text-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 transition"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={platformFilter}
            onChange={(e) => setPlatformFilter(e.target.value)}
            className="bg-[#141b2d] border border-[#1d273c] text-xs text-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 transition"
          >
            <option value="All">All Platforms</option>
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#141b2d] border border-[#1d273c] text-xs text-gray-300 rounded-xl px-3 py-2.5 focus:outline-none focus:border-purple-500 transition"
          >
            <option value="date-desc">Newest First</option>
            <option value="date-asc">Oldest First</option>
            <option value="company">Company Name (A-Z)</option>
            <option value="status">Status (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Applications Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-12 text-center space-y-3">
          <Building className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-sm font-bold text-white">No applications match your filter</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Try adjusting your search criteria or add a new job application.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((app) => {
            const status = app.applicationStatus || "Applied";
            return (
              <div
                key={app._id}
                className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-5 space-y-4 hover:border-purple-600/40 transition-all duration-200 group flex flex-col justify-between shadow-xl"
              >
                <div className="space-y-3">
                  {/* Top Row: Avatar & Status Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white font-extrabold text-sm shadow-md">
                        {app.companyName?.[0] || "C"}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition line-clamp-1">
                          {app.jobTitle}
                        </h3>
                        <p className="text-xs text-gray-400 font-medium">{app.companyName}</p>
                      </div>
                    </div>

                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider shrink-0 border ${
                      status === "Interview" || status === "Interviewing"
                        ? "bg-emerald-950/80 text-emerald-300 border-emerald-800/40"
                        : status === "Offer"
                        ? "bg-purple-950/80 text-purple-200 border border-purple-800/40"
                        : status === "Rejected"
                        ? "bg-rose-950/80 text-rose-300 border-rose-800/40"
                        : "bg-blue-950/80 text-blue-300 border-blue-800/40"
                    }`}>
                      {status}
                    </span>
                  </div>

                  {/* Metadata Specs */}
                  <div className="space-y-1.5 text-xs text-gray-400 pt-2 border-t border-[#1a2336]">
                    {app.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                        <span className="truncate">{app.location}</span>
                      </div>
                    )}
                    {app.platform && (
                      <div className="flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>Platform: {app.platform}</span>
                      </div>
                    )}
                    {app.nextFollowUpDate && (
                      <div className="flex items-center gap-1.5 text-amber-400 font-medium">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>Follow-up: {app.nextFollowUpDate}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-[#1a2336] text-xs">
                  <span className="text-[11px] text-gray-500">
                    Applied: {app.dateApplied || "—"}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openEdit(app)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#141b2d] transition"
                      title="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(app)}
                      className="p-1.5 rounded-lg text-gray-400 hover:text-rose-400 hover:bg-rose-950/30 transition"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      href={`/dashboard/job/${app._id}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#141b2d] text-purple-400 hover:text-purple-300 font-semibold transition"
                    >
                      <span>Details</span>
                      <ExternalLink className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add/Edit Modal */}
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
