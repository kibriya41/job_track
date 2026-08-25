"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, ChevronDown, MoreHorizontal, Settings } from "lucide-react";

// Mock brand logos / colored icons for visual presentation
const BRAND_ICONS = {
  "Byte Innovations": { bg: "bg-blue-600", text: "b" },
  "GenAI Labs": { bg: "bg-emerald-600", text: "g" },
  Ryven: { bg: "bg-gray-800 border border-gray-600", text: "R" },
  "Acme Corp": { bg: "bg-slate-700", text: "acme" },
  "TechNova Ltd.": { bg: "bg-indigo-600", text: "A" },
  "Zillion Tech": { bg: "bg-orange-600", text: "zi" },
  XpeedStudio: { bg: "bg-black border border-gray-700", text: "X" },
  SoftVerse: { bg: "bg-cyan-600", text: "S" },
};

function CompanyAvatar({ name }) {
  const brand = BRAND_ICONS[name] || { bg: "bg-purple-700", text: name?.[0] || "C" };

  return (
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0 ${brand.bg}`}>
      {brand.text}
    </div>
  );
}

export default function ApplicationTable({
  applications = [],
  onEdit,
  onDelete,
  onSearchChange,
  onStatusFilterChange,
  onPlatformFilterChange,
  statusFilter = "All",
  platformFilter = "All",
  searchQuery = "",
}) {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const getStatusBadge = (status) => {
    switch (status) {
      case "Applied":
        return "bg-blue-950/80 text-blue-400 border border-blue-800/50";
      case "Interview":
      case "Interviewing":
        return "bg-emerald-950/80 text-emerald-400 border border-emerald-800/50";
      case "Assignment":
        return "bg-amber-950/80 text-amber-400 border border-amber-800/50";
      case "Offer":
        return "bg-purple-950/80 text-purple-300 border border-purple-800/50";
      case "Rejected":
        return "bg-rose-950/80 text-rose-400 border border-rose-800/50";
      default:
        return "bg-gray-800 text-gray-400 border border-gray-700";
    }
  };

  const getTypeBadge = (type) => {
    if (type === "Internship") {
      return "bg-purple-950/70 text-purple-300 border border-purple-800/40";
    }
    return "bg-emerald-950/70 text-emerald-300 border border-emerald-800/40";
  };

  return (
    <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] overflow-hidden">
      {/* Top Search & Filter Bar */}
      <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1a2336]">
        <h2 className="text-base font-semibold text-white font-display shrink-0">
          Recent Applications
        </h2>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              placeholder="Search by company, title, recruiter..."
              className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl pl-9 pr-3 py-2 focus:outline-none focus:border-purple-500 transition"
            />
          </div>

          {/* Status Dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange && onStatusFilterChange(e.target.value)}
            className="bg-[#141b2d] border border-[#1d273c] text-xs text-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500 transition cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Assignment">Assignment</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
          </select>

          {/* Platform Dropdown */}
          <select
            value={platformFilter}
            onChange={(e) => onPlatformFilterChange && onPlatformFilterChange(e.target.value)}
            className="bg-[#141b2d] border border-[#1d273c] text-xs text-gray-300 rounded-xl px-3 py-2 focus:outline-none focus:border-purple-500 transition cursor-pointer"
          >
            <option value="All">All Platform</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Company Website">Company Website</option>
            <option value="Indeed">Indeed</option>
            <option value="Referral">Referral</option>
          </select>

          {/* Filter Button */}
          <button className="flex items-center gap-1.5 bg-[#141b2d] hover:bg-[#19233a] border border-[#1d273c] text-xs text-gray-300 px-3 py-2 rounded-xl transition">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-[700px] w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[#1a2336] text-gray-400 font-medium">
              <th className="px-5 py-3.5">Company</th>
              <th className="px-5 py-3.5">Job Title</th>
              <th className="px-5 py-3.5">Type</th>
              <th className="px-5 py-3.5">Applied On</th>
              <th className="px-5 py-3.5">Status</th>
              <th className="px-5 py-3.5">Follow-up</th>
              <th className="px-5 py-3.5">Response</th>
              <th className="px-5 py-3.5 text-right">
                <Settings className="w-3.5 h-3.5 inline text-gray-400" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#172033]">
            {applications.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-gray-500">
                  No job applications found.
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app._id || app.id} className="hover:bg-[#141b2d]/60 transition">
                  {/* Company */}
                  <td className="px-5 py-3.5 font-medium text-white">
                    <Link href={`/dashboard/job/${app._id}`} className="flex items-center gap-3 group">
                      <CompanyAvatar name={app.companyName} />
                      <span className="group-hover:text-purple-400 transition">{app.companyName}</span>
                    </Link>
                  </td>

                  {/* Job Title */}
                  <td className="px-5 py-3.5 text-gray-300 font-medium">
                    <Link href={`/dashboard/job/${app._id}`} className="hover:text-purple-400 transition">
                      {app.jobTitle}
                    </Link>
                  </td>

                  {/* Job Type */}
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold ${getTypeBadge(app.jobType)}`}>
                      {app.jobType || "Full-time"}
                    </span>
                  </td>

                  {/* Applied On */}
                  <td className="px-5 py-3.5 text-gray-400">
                    {app.dateApplied || "—"}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-3.5">
                    <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-semibold ${getStatusBadge(app.applicationStatus)}`}>
                      {app.applicationStatus}
                    </span>
                  </td>

                  {/* Follow-up */}
                  <td className="px-5 py-3.5 font-medium">
                    {app.nextFollowUpDate && app.nextFollowUpDate !== "—" ? (
                      <span className={app.applicationStatus === "Interview" || app.applicationStatus === "Interviewing" ? "text-emerald-400" : "text-amber-400"}>
                        {app.nextFollowUpDate}
                      </span>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>

                  {/* Response */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-1.5 font-medium">
                      <span className={`w-2 h-2 rounded-full ${app.responseReceived ? "bg-emerald-500" : "bg-rose-500"}`} />
                      <span className={app.responseReceived ? "text-gray-200" : "text-gray-400"}>
                        {app.responseReceived ? "Yes" : "No"}
                      </span>
                    </div>
                  </td>

                  {/* Actions Menu */}
                  <td className="px-5 py-3.5 text-right relative">
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === app._id ? null : app._id)}
                      className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-[#1a2336] transition"
                    >
                      <MoreHorizontal className="w-4 h-4" />
                    </button>

                    {activeDropdown === app._id && (
                      <div className="absolute right-5 top-10 z-20 w-36 rounded-xl bg-[#141b2d] border border-[#1d273c] shadow-xl py-1 text-left text-xs">
                        <Link
                          href={`/dashboard/job/${app._id}`}
                          onClick={() => setActiveDropdown(null)}
                          className="block w-full px-3 py-2 text-gray-300 hover:text-white hover:bg-purple-950/40 text-left transition"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => {
                            setActiveDropdown(null);
                            onEdit && onEdit(app);
                          }}
                          className="w-full px-3 py-2 text-gray-300 hover:text-white hover:bg-purple-950/40 text-left transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setActiveDropdown(null);
                            onDelete && onDelete(app);
                          }}
                          className="w-full px-3 py-2 text-rose-400 hover:bg-rose-950/40 text-left transition"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-[#1a2336] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
        <div>Showing 1 to {applications.length} of 42 applications</div>

        <div className="flex items-center gap-1.5">
          <button className="w-7 h-7 rounded-lg border border-[#1d273c] bg-[#141b2d] text-gray-400 flex items-center justify-center hover:bg-[#19233a] transition">
            ‹
          </button>
          <button className="w-7 h-7 rounded-lg bg-purple-600 text-white font-bold flex items-center justify-center shadow-md shadow-purple-600/30">
            1
          </button>
          <button className="w-7 h-7 rounded-lg border border-[#1d273c] bg-[#141b2d] text-gray-400 flex items-center justify-center hover:bg-[#19233a] transition">
            2
          </button>
          <button className="w-7 h-7 rounded-lg border border-[#1d273c] bg-[#141b2d] text-gray-400 flex items-center justify-center hover:bg-[#19233a] transition">
            3
          </button>
          <span className="px-1 text-gray-500">...</span>
          <button className="w-7 h-7 rounded-lg border border-[#1d273c] bg-[#141b2d] text-gray-400 flex items-center justify-center hover:bg-[#19233a] transition">
            6
          </button>
          <button className="w-7 h-7 rounded-lg border border-[#1d273c] bg-[#141b2d] text-gray-400 flex items-center justify-center hover:bg-[#19233a] transition">
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

