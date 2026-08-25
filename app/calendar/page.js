"use client";

import { useState, useEffect, useMemo } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Plus, 
  Trash2, 
  StickyNote, 
  X, 
  Clock, 
  Briefcase, 
  MapPin, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle,
  Tag
} from "lucide-react";
import Link from "next/link";
import { api } from "@/lib/api";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Reference demo applications to display on calendar date-by-date
const DEFAULT_DEMO_APPLICATIONS = [
  {
    _id: "demo-1",
    companyName: "Byte Innovations",
    jobTitle: "Software Engineering Intern",
    jobType: "Internship",
    location: "San Francisco, CA (Hybrid)",
    dateApplied: "2026-08-17",
    applicationStatus: "Applied",
    nextFollowUpDate: "2026-08-30",
    reminderDate: "2026-08-30",
    reminderNote: "Follow up on Byte Innovations - Software Engineering Intern",
    platform: "LinkedIn",
  },
  {
    _id: "demo-2",
    companyName: "GenAI Labs",
    jobTitle: "Full Stack Developer",
    jobType: "Full-time",
    location: "Remote (US/Canada)",
    dateApplied: "2026-08-20",
    applicationStatus: "Applied",
    nextFollowUpDate: "2026-08-29",
    reminderDate: "2026-08-29",
    reminderNote: "Follow up on GenAI Labs - Full Stack Developer",
    platform: "Company Website",
  },
  {
    _id: "demo-3",
    companyName: "Ryven",
    jobTitle: "MERN Stack Intern",
    jobType: "Internship",
    location: "Remote",
    dateApplied: "2026-08-21",
    applicationStatus: "Applied",
    nextFollowUpDate: "2026-09-02",
    platform: "LinkedIn",
  },
  {
    _id: "demo-4",
    companyName: "Acme Corp",
    jobTitle: "Frontend Developer",
    jobType: "Full-time",
    location: "New York, NY (On-site)",
    dateApplied: "2026-08-10",
    applicationStatus: "Interview",
    nextFollowUpDate: "2026-08-28",
    reminderDate: "2026-08-28",
    reminderNote: "Technical interview round 2 prep for Acme Corp",
    platform: "Referral",
  },
  {
    _id: "demo-5",
    companyName: "TechNova Ltd.",
    jobTitle: "Backend Developer",
    jobType: "Full-time",
    location: "Austin, TX (Remote)",
    dateApplied: "2026-08-05",
    applicationStatus: "Interview",
    nextFollowUpDate: "2026-08-27",
    platform: "Company Website",
  },
  {
    _id: "demo-6",
    companyName: "Zillion Tech",
    jobTitle: "Software Engineer",
    jobType: "Full-time",
    location: "Seattle, WA (On-site)",
    dateApplied: "2026-07-28",
    applicationStatus: "Assignment",
    nextFollowUpDate: "2026-08-26",
    platform: "Indeed",
  },
  {
    _id: "demo-7",
    companyName: "XpeedStudio",
    jobTitle: "Junior Developer",
    jobType: "Internship",
    location: "Dhaka, Bangladesh",
    dateApplied: "2026-07-20",
    applicationStatus: "Rejected",
    platform: "LinkedIn",
  },
];

function toDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function normalizeDateKey(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export default function PublicCalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [applications, setApplications] = useState(DEFAULT_DEMO_APPLICATIONS);
  const [notes, setNotes] = useState({});
  const [newNoteText, setNewNoteText] = useState("");
  const [newNoteTag, setNewNoteTag] = useState("Reminder");
  const [activeTab, setActiveTab] = useState("all"); // "all", "notes", "jobs"

  // Fetch applications from server or fallback to demo
  useEffect(() => {
    (async () => {
      try {
        const data = await api.list();
        if (Array.isArray(data) && data.length > 0) {
          setApplications(data);
        }
      } catch (_) {}
    })();
  }, []);

  // Load saved notes from localStorage & listen for updates
  useEffect(() => {
    function loadSavedNotes() {
      try {
        const saved = localStorage.getItem("jobtrack_public_calendar_notes");
        if (saved) {
          setNotes(JSON.parse(saved));
        } else {
          // Initial sample notes
          const currentKey = toDateKey(today.getFullYear(), today.getMonth(), today.getDate());
          const initial = {
            [currentKey]: [
              { id: "note-1", text: "Follow up with HR regarding Frontend position", tag: "Follow-up", createdAt: new Date().toISOString() },
              { id: "note-2", text: "Review React & System Design notes", tag: "Prep", createdAt: new Date().toISOString() }
            ]
          };
          setNotes(initial);
          localStorage.setItem("jobtrack_public_calendar_notes", JSON.stringify(initial));
        }
      } catch (_) {}
    }

    loadSavedNotes();

    function handleCustomUpdate(e) {
      if (e.detail) setNotes(e.detail);
      else loadSavedNotes();
    }

    window.addEventListener("calendar_notes_updated", handleCustomUpdate);
    window.addEventListener("storage", loadSavedNotes);

    return () => {
      window.removeEventListener("calendar_notes_updated", handleCustomUpdate);
      window.removeEventListener("storage", loadSavedNotes);
    };
  }, []);

  const saveNotes = (updated) => {
    setNotes(updated);
    try {
      localStorage.setItem("jobtrack_public_calendar_notes", JSON.stringify(updated));
    } catch (_) {}
  };

  // Build mapping of date -> applications (applied date, next follow up date, reminder date)
  const applicationsByDate = useMemo(() => {
    const map = {};
    const add = (k, item) => {
      if (!k) return;
      if (!map[k]) map[k] = [];
      map[k].push(item);
    };

    for (const app of applications) {
      const appliedKey = normalizeDateKey(app.dateApplied);
      const followupKey = normalizeDateKey(app.nextFollowUpDate);
      const reminderKey = normalizeDateKey(app.reminderDate);

      if (appliedKey) {
        add(appliedKey, { type: "applied", app, label: "Applied" });
      }
      if (followupKey && followupKey !== appliedKey) {
        add(followupKey, { type: "followup", app, label: "Follow-up" });
      }
      if (reminderKey && reminderKey !== appliedKey && reminderKey !== followupKey) {
        add(reminderKey, { type: "reminder", app, label: "Notice Reminder" });
      }
    }
    return map;
  }, [applications]);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const totalCells = Math.ceil((firstDayOfWeek + daysInMonth) / 7) * 7;
  const todayDate = today.getDate();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  function prevMonth() {
    if (month === 0) {
      setYear((y) => y - 1);
      setMonth(11);
    } else {
      setMonth((m) => m - 1);
    }
    setSelectedDay(1);
  }

  function nextMonth() {
    if (month === 11) {
      setYear((y) => y + 1);
      setMonth(0);
    } else {
      setMonth((m) => m + 1);
    }
    setSelectedDay(1);
  }

  function goToday() {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
    setSelectedDay(today.getDate());
  }

  const selectedDateKey = selectedDay ? toDateKey(year, month, selectedDay) : null;
  const selectedDayNotes = selectedDateKey ? (notes[selectedDateKey] || []) : [];
  const selectedDayJobs = selectedDateKey ? (applicationsByDate[selectedDateKey] || []) : [];

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNoteText.trim() || !selectedDateKey) return;

    const newNote = {
      id: Date.now().toString(),
      text: newNoteText.trim(),
      tag: newNoteTag,
      createdAt: new Date().toISOString()
    };

    const currentNotes = notes[selectedDateKey] || [];
    const updated = {
      ...notes,
      [selectedDateKey]: [...currentNotes, newNote]
    };

    saveNotes(updated);
    setNewNoteText("");
  };

  const handleDeleteNote = (noteId) => {
    if (!selectedDateKey || !notes[selectedDateKey]) return;
    const filtered = notes[selectedDateKey].filter((n) => n.id !== noteId);
    const updated = { ...notes };
    if (filtered.length > 0) {
      updated[selectedDateKey] = filtered;
    } else {
      delete updated[selectedDateKey];
    }
    saveNotes(updated);
  };

  const cells = useMemo(() => {
    return Array.from({ length: totalCells }, (_, i) => {
      const dayNum = i - firstDayOfWeek + 1;
      if (dayNum < 1 || dayNum > daysInMonth) return null;
      const key = toDateKey(year, month, dayNum);
      const dayNotes = notes[key] || [];
      const dayJobs = applicationsByDate[key] || [];
      return {
        dayNum,
        key,
        dayNotes,
        dayJobs,
        totalItems: dayNotes.length + dayJobs.length
      };
    });
  }, [year, month, daysInMonth, firstDayOfWeek, totalCells, notes, applicationsByDate]);

  const monthTotalCount = cells.reduce((sum, c) => sum + (c?.totalItems || 0), 0);

  const selectedDateFormatted = selectedDay 
    ? new Date(year, month, selectedDay).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })
    : null;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#090d16] text-gray-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/80 border border-purple-800/50 text-purple-300 text-xs font-semibold mb-2">
              <CalendarIcon className="w-3.5 h-3.5 text-purple-400" />
              <span>Interactive Schedule & Application Tracker</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-white tracking-tight">
              Calendar, Notes & Job Details
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Select any date to view scheduled job application details, interview follow-ups, and add personal notes side-by-side.
            </p>
          </div>

          {/* Month Navigator */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              onClick={goToday}
              className="px-3 py-2 text-xs font-semibold text-gray-300 bg-[#111726] border border-[#1a2336] rounded-xl hover:border-gray-500 hover:text-white transition shadow-sm"
            >
              Today
            </button>
            <div className="flex items-center bg-[#111726] border border-[#1a2336] rounded-xl overflow-hidden shadow-md">
              <button
                onClick={prevMonth}
                className="p-2 text-gray-400 hover:text-white hover:bg-[#1a2336] transition"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-3 py-2 text-xs font-bold text-white min-w-[130px] text-center">
                {MONTHS[month]} {year}
              </span>
              <button
                onClick={nextMonth}
                className="p-2 text-gray-400 hover:text-white hover:bg-[#1a2336] transition"
                aria-label="Next month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 bg-[#0f1524]/60 border border-[#1a2336] px-4 py-2 rounded-2xl">
          <span className="font-semibold text-gray-300">Legend:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <span>Applied Role</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>Follow-up Deadline</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
            <span>Custom Note / Reminder</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Interview Stage</span>
          </div>
        </div>

        {/* Main 2-Column Split: Calendar (Always Visible) + Date Details & Note Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left / Main Column: Calendar Grid (Always visible) */}
          <div className="lg:col-span-7 xl:col-span-8 rounded-3xl bg-[#0d1424] border border-[#1a2336] overflow-hidden shadow-2xl">
            {/* Weekday Headers */}
            <div className="grid grid-cols-7 border-b border-[#1a2336] bg-[#0f1524]/60">
              {WEEKDAYS.map((d) => (
                <div key={d} className="py-3 text-center text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                  {d}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7">
              {cells.map((cell, idx) => {
                if (!cell) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="h-24 sm:h-28 border-b border-r border-[#111726] last:border-r-0 bg-[#090d16]/40"
                    />
                  );
                }

                const isToday = isCurrentMonth && cell.dayNum === todayDate;
                const isSelected = selectedDay === cell.dayNum;
                const hasNotes = cell.dayNotes.length > 0;
                const hasJobs = cell.dayJobs.length > 0;

                return (
                  <div
                    key={cell.key}
                    onClick={() => setSelectedDay(cell.dayNum)}
                    className={`h-24 sm:h-28 border-b border-r border-[#111726] p-1.5 sm:p-2 flex flex-col justify-between cursor-pointer transition-all duration-150 group relative ${
                      isSelected
                        ? "bg-purple-950/40 ring-2 ring-inset ring-purple-500 shadow-inner"
                        : hasJobs || hasNotes
                        ? "hover:bg-[#131b2e]"
                        : "hover:bg-[#111726]"
                    } ${idx % 7 === 6 ? "border-r-0" : ""}`}
                  >
                    {/* Day number & Indicators */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full transition ${
                          isToday
                            ? "bg-purple-600 text-white shadow-md shadow-purple-600/40"
                            : isSelected
                            ? "bg-purple-800 text-purple-200"
                            : "text-gray-400 group-hover:text-gray-200"
                        }`}
                      >
                        {cell.dayNum}
                      </span>
                      
                      <div className="flex items-center gap-1">
                        {hasJobs && (
                          <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-sm" title="Job Application Event" />
                        )}
                        {hasNotes && (
                          <span className="w-2 h-2 rounded-full bg-pink-500 shadow-sm" title="Custom Note" />
                        )}
                      </div>
                    </div>

                    {/* Compact Pills on Date Cell */}
                    <div className="flex flex-col gap-1 overflow-hidden">
                      {/* Job Pills */}
                      {cell.dayJobs.slice(0, 1).map((item, i) => (
                        <div
                          key={`job-pill-${i}`}
                          className={`flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-semibold truncate border ${
                            item.app.applicationStatus === "Interview"
                              ? "bg-emerald-950/70 text-emerald-300 border-emerald-800/40"
                              : item.type === "followup"
                              ? "bg-amber-950/70 text-amber-300 border-amber-800/40"
                              : "bg-purple-950/70 text-purple-300 border-purple-800/40"
                          }`}
                        >
                          <Briefcase className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{item.app.companyName}</span>
                        </div>
                      ))}

                      {/* Note Pills */}
                      {cell.dayNotes.slice(0, 1).map((n) => (
                        <div
                          key={`note-pill-${n.id}`}
                          className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-semibold truncate bg-pink-950/70 text-pink-300 border border-pink-800/40"
                        >
                          <StickyNote className="w-2.5 h-2.5 shrink-0 text-pink-400" />
                          <span className="truncate">{n.text}</span>
                        </div>
                      ))}

                      {cell.totalItems > 2 && (
                        <span className="text-[9px] text-gray-500 font-medium px-1">
                          +{cell.totalItems - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Date Details, Job Applications & Note Add Panel */}
          <div className="lg:col-span-5 xl:col-span-4 rounded-3xl bg-[#0d1424] border border-[#1a2336] overflow-hidden shadow-2xl flex flex-col">
            
            {/* Selected Date Header */}
            <div className="p-4 sm:p-5 border-b border-[#1a2336] bg-[#0f1524]/80">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">Date Overview</span>
                  <h2 className="text-base font-bold text-white mt-0.5">{selectedDateFormatted}</h2>
                </div>
                <div className="text-right">
                  <span className="text-xs px-2.5 py-1 rounded-xl bg-[#141b2d] border border-[#1d273c] text-gray-300 font-semibold">
                    {selectedDayJobs.length} Job{selectedDayJobs.length !== 1 ? "s" : ""} • {selectedDayNotes.length} Note{selectedDayNotes.length !== 1 ? "s" : ""}
                  </span>
                </div>
              </div>

              {/* View Tabs */}
              <div className="flex items-center gap-1 mt-3 bg-[#111726] p-1 rounded-xl border border-[#1a2336]">
                <button
                  onClick={() => setActiveTab("all")}
                  className={`flex-1 py-1 text-xs font-semibold rounded-lg transition ${
                    activeTab === "all" ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  All ({selectedDayJobs.length + selectedDayNotes.length})
                </button>
                <button
                  onClick={() => setActiveTab("jobs")}
                  className={`flex-1 py-1 text-xs font-semibold rounded-lg transition ${
                    activeTab === "jobs" ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  Jobs ({selectedDayJobs.length})
                </button>
                <button
                  onClick={() => setActiveTab("notes")}
                  className={`flex-1 py-1 text-xs font-semibold rounded-lg transition ${
                    activeTab === "notes" ? "bg-purple-600 text-white shadow-sm" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  Notes ({selectedDayNotes.length})
                </button>
              </div>
            </div>

            {/* Quick Add Note Form for Selected Date */}
            <form onSubmit={handleAddNote} className="p-4 border-b border-[#1a2336] bg-[#090d16]/70 space-y-3">
              <label className="block text-[11px] font-semibold text-gray-300 flex items-center gap-1.5">
                <StickyNote className="w-3.5 h-3.5 text-pink-400" />
                <span>Add Note for this Date</span>
              </label>

              <input
                type="text"
                required
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="e.g. System design interview at 3 PM, follow-up..."
                className="w-full bg-[#141b2d] border border-[#1d273c] text-xs text-white placeholder-gray-500 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-purple-500 transition"
              />

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {["Reminder", "Interview", "Prep", "Follow-up"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setNewNoteTag(tag)}
                      className={`px-2 py-0.5 rounded-lg text-[10px] font-semibold transition ${
                        newNoteTag === tag
                          ? "bg-purple-600 text-white shadow-sm"
                          : "bg-[#141b2d] text-gray-400 hover:text-gray-200 border border-[#1d273c]"
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={!newNoteText.trim()}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 text-white font-bold text-xs rounded-xl shadow-md transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Note</span>
                </button>
              </div>
            </form>

            {/* Scrollable Events & Jobs Details List */}
            <div className="p-4 space-y-3 max-h-[460px] overflow-y-auto">
              
              {/* Job Applications for Selected Date */}
              {(activeTab === "all" || activeTab === "jobs") && selectedDayJobs.length > 0 && (
                <div className="space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-400 block">
                    Job Applications on Date ({selectedDayJobs.length})
                  </span>

                  {selectedDayJobs.map((item, idx) => (
                    <div
                      key={`job-detail-${item.app._id}-${idx}`}
                      className="p-3.5 rounded-2xl bg-[#141b2d] border border-[#1d273c] space-y-2 hover:border-purple-600/40 transition group"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-purple-950 border border-purple-800/40 flex items-center justify-center text-purple-300 font-bold text-xs shrink-0">
                            {item.app.companyName?.[0] || "C"}
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white group-hover:text-purple-300 transition">
                              {item.app.jobTitle}
                            </h4>
                            <p className="text-[11px] text-gray-400">{item.app.companyName}</p>
                          </div>
                        </div>

                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold shrink-0 ${
                          item.app.applicationStatus === "Interview"
                            ? "bg-emerald-950/80 text-emerald-300 border border-emerald-800/40"
                            : item.app.applicationStatus === "Rejected"
                            ? "bg-rose-950/80 text-rose-300 border border-rose-800/40"
                            : "bg-purple-950/80 text-purple-300 border border-purple-800/40"
                        }`}>
                          {item.label} • {item.app.applicationStatus}
                        </span>
                      </div>

                      {/* Job Metadata specs */}
                      <div className="flex flex-wrap items-center gap-3 text-[11px] text-gray-400 pt-1 border-t border-[#1a2336]">
                        {item.app.location && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-gray-500" />
                            <span>{item.app.location}</span>
                          </span>
                        )}
                        {item.app.platform && (
                          <span className="text-purple-400">via {item.app.platform}</span>
                        )}
                      </div>

                      {/* Link to Job Details */}
                      <div className="pt-1 flex items-center justify-between">
                        <span className="text-[10px] text-gray-500">
                          {item.type === "applied" ? `Applied on ${item.app.dateApplied}` : `Follow-up: ${item.app.nextFollowUpDate}`}
                        </span>
                        <Link
                          href={`/dashboard/job/${item.app._id}`}
                          className="inline-flex items-center gap-1 text-[11px] font-semibold text-purple-400 hover:text-purple-300 transition"
                        >
                          <span>Full Job Details</span>
                          <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Custom Date Notes */}
              {(activeTab === "all" || activeTab === "notes") && selectedDayNotes.length > 0 && (
                <div className="space-y-2.5 pt-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-pink-400 block">
                    Custom Notes & Reminders ({selectedDayNotes.length})
                  </span>

                  {selectedDayNotes.map((note) => (
                    <div
                      key={note.id}
                      className="p-3 rounded-2xl bg-[#141b2d] border border-[#1d273c] space-y-1.5 relative group hover:border-pink-500/40 transition"
                    >
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-pink-950/80 text-pink-300 border border-pink-800/40">
                          {note.tag || "Note"}
                        </span>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="text-gray-500 hover:text-rose-400 p-1 rounded-lg hover:bg-rose-950/30 transition"
                          title="Delete note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-200 whitespace-pre-wrap leading-relaxed">
                        {note.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Empty state for the selected date */}
              {selectedDayJobs.length === 0 && selectedDayNotes.length === 0 && (
                <div className="py-12 text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-[#141b2d] border border-[#1d273c] flex items-center justify-center mx-auto text-gray-500">
                    <CalendarIcon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold text-gray-300">No events or notes on this date</p>
                  <p className="text-[11px] text-gray-500 max-w-[220px] mx-auto">
                    Add a reminder using the form above or check other dates.
                  </p>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="rounded-3xl bg-[#0f1524] border border-[#1a2336] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-sm font-bold text-white">Need to create or update your job applications?</h3>
            <p className="text-xs text-gray-400">Head over to the dashboard to log new applications and sync automated calendar reminders.</p>
          </div>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-purple-600/30 transition shrink-0"
          >
            Open Dashboard
          </Link>
        </div>

      </div>
    </div>
  );
}
