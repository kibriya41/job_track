"use client";

import { useEffect, useState, useMemo } from "react";
import { useSession } from "@/lib/auth-client";
import Link from "next/link";
import { 
  Briefcase, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  BarChart3, 
  Shield, 
  FileText, 
  Users, 
  Sparkles, 
  Calendar, 
  ChevronRight,
  Star,
  Zap,
  LayoutDashboard,
  MapPin,
  TrendingUp,
  Target,
  Bell,
  Search
} from "lucide-react";
import { fetchAllApplications, calculateApplicationMetrics } from "@/lib/data-store";

export default function Home() {
  const { data: session } = useSession();
  const [applications, setApplications] = useState([]);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    (async () => {
      const data = await fetchAllApplications();
      setApplications(data);
    })();

    const handleUpdate = (e) => {
      if (e.detail && Array.isArray(e.detail)) setApplications(e.detail);
    };
    window.addEventListener("applications_data_updated", handleUpdate);
    return () => window.removeEventListener("applications_data_updated", handleUpdate);
  }, []);

  const metrics = useMemo(() => calculateApplicationMetrics(applications), [applications]);

  const filteredPreview = useMemo(() => {
    if (activeFilter === "All") return applications.slice(0, 5);
    return applications
      .filter((a) => (a.applicationStatus || "").toLowerCase() === activeFilter.toLowerCase())
      .slice(0, 5);
  }, [applications, activeFilter]);

  // Dynamic upcoming followups preview
  const upcomingFollowups = useMemo(() => {
    return applications
      .filter((a) => a.nextFollowUpDate && a.nextFollowUpDate !== "—")
      .slice(0, 3);
  }, [applications]);

  return (
    <div className="min-h-screen bg-[#090d16] text-gray-100 selection:bg-purple-600/30 font-body overflow-x-hidden">
      {/* Background Gradient Orbs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-purple-900/25 via-indigo-900/10 to-transparent blur-[140px] pointer-events-none -z-10" />

      {/* Hero Section */}
      <section className="pt-16 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center space-y-8">
        {/* Top Live Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-800/50 text-purple-300 text-xs font-semibold shadow-inner animate-in fade-in duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Real-time Job Search Command Center • {applications.length} Active Records</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display text-white tracking-tight leading-tight max-w-4xl mx-auto">
          Track your job applications and <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-500 bg-clip-text text-transparent">never miss an opportunity.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Organize applications, synchronize calendar reminders, monitor response rates ({metrics.responseRate}%), and manage recruiter contacts in one unified hub.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href={session ? "/dashboard" : "/signup"}
            className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-xl shadow-purple-600/30 hover:scale-[1.02] transition-all duration-200"
          >
            <span>{session ? "Open Dashboard" : "Start Tracking For Free"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/calendar"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f1524] hover:bg-[#141b2d] border border-[#1a2336] hover:border-gray-700 text-sm font-semibold text-gray-300 hover:text-white transition-all duration-200"
          >
            <Calendar className="w-4 h-4 text-purple-400" />
            <span>Interactive Calendar</span>
          </Link>
          <Link
            href="/dashboard/statistics"
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0f1524] hover:bg-[#141b2d] border border-[#1a2336] hover:border-gray-700 text-sm font-semibold text-gray-300 hover:text-white transition-all duration-200"
          >
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span>Live Analytics</span>
          </Link>
        </div>

        {/* Interactive Live Hero UI Component */}
        <div className="pt-8 max-w-5xl mx-auto">
          <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-4 sm:p-6 shadow-2xl shadow-purple-950/30 text-left relative overflow-hidden group">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#1a2336]">
              <div className="flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-white font-bold font-display ml-2">JobTrack Live Interactive Board</span>
              </div>
              
              {/* Dynamic Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                {["All", "Applied", "Interview", "Offer", "Rejected"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setActiveFilter(status)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                      activeFilter === status
                        ? "bg-purple-600 text-white shadow-sm"
                        : "bg-[#141b2d] text-gray-400 hover:text-gray-200 border border-[#1d273c]"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Metric Stat Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
              <div className="p-3.5 rounded-2xl bg-[#141b2d] border border-[#1d273c] space-y-1">
                <span className="text-[10px] text-gray-400 uppercase font-semibold">Total Applications</span>
                <div className="text-xl font-bold text-white font-display">{metrics.total}</div>
                <div className="h-1 rounded-full bg-purple-600/50 w-full mt-1" />
              </div>
              <div className="p-3.5 rounded-2xl bg-[#141b2d] border border-[#1d273c] space-y-1">
                <span className="text-[10px] text-amber-400 uppercase font-semibold">Waiting Response</span>
                <div className="text-xl font-bold text-white font-display">{metrics.waiting}</div>
                <div className="h-1 rounded-full bg-amber-500/50 w-full mt-1" />
              </div>
              <div className="p-3.5 rounded-2xl bg-[#141b2d] border border-[#1d273c] space-y-1">
                <span className="text-[10px] text-emerald-400 uppercase font-semibold">Interviews ({metrics.interviewRate}%)</span>
                <div className="text-xl font-bold text-white font-display">{metrics.interviews}</div>
                <div className="h-1 rounded-full bg-emerald-500/50 w-full mt-1" />
              </div>
              <div className="p-3.5 rounded-2xl bg-[#141b2d] border border-[#1d273c] space-y-1">
                <span className="text-[10px] text-purple-300 uppercase font-semibold">Job Offers ({metrics.offerRate}%)</span>
                <div className="text-xl font-bold text-white font-display">{metrics.offers}</div>
                <div className="h-1 rounded-full bg-purple-400/50 w-full mt-1" />
              </div>
            </div>

            {/* Dynamic Applications Table Preview */}
            <div className="rounded-2xl bg-[#141b2d] border border-[#1d273c] overflow-hidden text-xs">
              <div className="px-4 py-3 bg-[#111726] border-b border-[#1d273c] font-semibold text-gray-300 flex items-center justify-between">
                <span>Active Tracked Roles ({filteredPreview.length})</span>
                <Link href="/dashboard/applications" className="text-[11px] text-purple-400 hover:text-purple-300 font-semibold inline-flex items-center gap-1">
                  <span>Open Full CRM</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="divide-y divide-[#1d273c]/60">
                {filteredPreview.length === 0 ? (
                  <div className="py-8 text-center text-xs text-gray-500">
                    No applications currently under &ldquo;{activeFilter}&rdquo; status.
                  </div>
                ) : (
                  filteredPreview.map((app) => (
                    <div key={app._id} className="p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#1a2336]/40 transition">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-md shrink-0">
                          {app.companyName?.[0] || "C"}
                        </div>
                        <div>
                          <div className="font-bold text-white text-xs">{app.companyName}</div>
                          <div className="text-[11px] text-gray-400">{app.jobTitle} • {app.location || "Remote"}</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-semibold bg-[#111726] text-gray-300 border border-[#1d273c]">
                          {app.jobType || "Full-time"}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${
                          app.applicationStatus === "Interview" || app.applicationStatus === "Interviewing"
                            ? "bg-emerald-950/80 text-emerald-300 border-emerald-800/40"
                            : app.applicationStatus === "Offer"
                            ? "bg-purple-950/80 text-purple-200 border border-purple-800/40"
                            : app.applicationStatus === "Rejected"
                            ? "bg-rose-950/80 text-rose-300 border border-rose-800/40"
                            : "bg-blue-950/80 text-blue-300 border border-blue-800/40"
                        }`}>
                          {app.applicationStatus}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Upcoming Followups Banner in Preview */}
            {upcomingFollowups.length > 0 && (
              <div className="mt-4 p-3 rounded-2xl bg-[#090d16]/80 border border-[#1a2336] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 text-amber-400 font-semibold">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>Next scheduled deadline: {upcomingFollowups[0].companyName} ({upcomingFollowups[0].nextFollowUpDate})</span>
                </div>
                <Link href="/dashboard/followups" className="text-purple-400 hover:text-purple-300 font-semibold text-[11px]">
                  View all follow-ups →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-extrabold font-display text-white tracking-tight">
            Everything you need to land your next role
          </h2>
          <p className="text-xs md:text-sm text-gray-400">
            Engineered for developers, designers, and professionals searching for high-impact opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature 1 */}
          <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 hover:border-purple-600/50 transition duration-200 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-purple-950/80 border border-purple-800/50 text-purple-400 flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Smart Application CRM</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Organize all job applications by status with full CRUD editing, recruiter linking, and live status badge indicators.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 hover:border-amber-600/50 transition duration-200 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-amber-950/80 border border-amber-800/50 text-amber-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Automated Follow-up Engine</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Never let a recruiter email slip away. Get automatic overdue, today, and upcoming schedule alerts.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 hover:border-emerald-600/50 transition duration-200 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-emerald-950/80 border border-emerald-800/50 text-emerald-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Interactive Calendar & Notes</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Sync job milestones with personal calendar notes date-by-date without losing grid visibility.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 hover:border-blue-600/50 transition duration-200 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-blue-950/80 border border-blue-800/50 text-blue-400 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Pipeline Analytics & Funnels</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Visualize stage conversions, platform channels, and response rates updated in real-time.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 hover:border-indigo-600/50 transition duration-200 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-indigo-950/80 border border-indigo-800/50 text-indigo-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Interview Prep & Notes Journal</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Keep interview prep questions, salary history, and takeaways logged per application.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 hover:border-purple-600/50 transition duration-200 shadow-xl">
            <div className="w-10 h-10 rounded-2xl bg-purple-950/80 border border-purple-800/50 text-purple-400 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-white font-display">Private & Session Secured</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Protected by Next.js 15 and encrypted auth sessions with instantaneous client-side persistence.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Step Workflow Section */}
      <section id="workflow" className="py-16 bg-[#0c111e] border-y border-[#1a2336]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold font-display text-white tracking-tight">
              How JobTrack Works
            </h2>
            <p className="text-xs md:text-sm text-gray-400">
              Three simple steps to regain total control over your job search pipeline.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 relative shadow-xl">
              <div className="w-8 h-8 rounded-xl bg-purple-600 text-white font-bold text-xs flex items-center justify-center font-display">
                01
              </div>
              <h3 className="text-base font-bold text-white font-display">Log Applications</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Add job titles, company names, applied platforms, and compensation details in seconds.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 relative shadow-xl">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-display">
                02
              </div>
              <h3 className="text-base font-bold text-white font-display">Track & Follow Up</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Monitor stages from interview to assignment and get automated follow-up reminders.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-[#0f1524] border border-[#1a2336] space-y-3 relative shadow-xl">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center font-display">
                03
              </div>
              <h3 className="text-base font-bold text-white font-display">Ace Interviews & Offers</h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                Review interview notes, recruiter contacts, and accept the best job offer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Callout Card */}
      <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto text-center">
        <div className="rounded-3xl bg-gradient-to-tr from-purple-950 via-[#0f1524] to-indigo-950 border border-purple-700/50 p-8 sm:p-12 space-y-6 shadow-2xl shadow-purple-900/30 relative overflow-hidden">
          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
            Ready to supercharge your job search?
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto leading-relaxed">
            Join thousands of professionals using JobTrack to organize applications, track follow-ups, and land their dream jobs.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={session ? "/dashboard" : "/signup"}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-sm rounded-xl shadow-xl shadow-purple-600/40 hover:scale-105 transition-all duration-200"
            >
              <span>{session ? "Go to Dashboard" : "Create Your Free Account"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/calendar"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141b2d] hover:bg-[#1c263d] text-white font-bold text-sm rounded-xl border border-[#1d273c] transition"
            >
              <Calendar className="w-4 h-4 text-purple-400" />
              <span>View Interactive Calendar</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#1a2336] bg-[#070a12] text-xs text-gray-500">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-purple-600 flex items-center justify-center text-white">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
            <span className="font-bold text-gray-300 font-display">JobTrack</span>
            <span>© 2026 JobTrack. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-gray-300 transition">About Us</Link>
            <Link href="/calendar" className="hover:text-gray-300 transition">Calendar</Link>
            <Link href="/dashboard" className="hover:text-gray-300 transition">Dashboard</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
