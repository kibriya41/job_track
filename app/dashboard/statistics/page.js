"use client";

import { useEffect, useState, useMemo } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Target, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  XCircle,
  Building,
  Globe
} from "lucide-react";
import { fetchAllApplications, calculateApplicationMetrics } from "@/lib/data-store";

export default function StatisticsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const metrics = useMemo(() => calculateApplicationMetrics(applications), [applications]);

  // Dynamic platform breakdown
  const platformStats = useMemo(() => {
    const counts = {};
    for (const a of applications) {
      const p = a.platform || "Direct";
      counts[p] = (counts[p] || 0) + 1;
    }
    const total = applications.length || 1;
    return Object.entries(counts).map(([name, count]) => ({
      name,
      count,
      pct: ((count / total) * 100).toFixed(0),
    }));
  }, [applications]);

  // Dynamic status distribution
  const statusStats = useMemo(() => {
    const total = applications.length || 1;
    return [
      { label: "Applied (Waiting)", count: metrics.waiting, color: "bg-blue-500", text: "text-blue-400" },
      { label: "Interviews", count: metrics.interviews, color: "bg-emerald-500", text: "text-emerald-400" },
      { label: "Assignments", count: metrics.assignments, color: "bg-indigo-500", text: "text-indigo-400" },
      { label: "Job Offers", count: metrics.offers, color: "bg-purple-500", text: "text-purple-400" },
      { label: "Rejected", count: metrics.rejected, color: "bg-rose-500", text: "text-rose-400" },
    ];
  }, [applications, metrics]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-xl md:text-2xl font-bold font-display text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-purple-400" />
          Live Application Analytics & Pipeline Trends
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Real-time metrics, conversion rates, and channel effectiveness computed from your {applications.length} applications.
        </p>
      </header>

      {/* Top Rates Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-6 space-y-3 shadow-xl">
          <div className="w-10 h-10 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-emerald-400 font-display">{metrics.responseRate}%</div>
            <div className="text-xs font-bold text-white mt-1">Response Rate</div>
            <div className="text-[11px] text-gray-400">{metrics.responseReceivedCount} of {metrics.total} applications responded</div>
          </div>
          <div className="h-1.5 rounded-full bg-[#172033] overflow-hidden">
            <div className="h-full bg-emerald-500 rounded-full transition-all duration-700" style={{ width: `${metrics.responseRate}%` }} />
          </div>
        </div>

        <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-6 space-y-3 shadow-xl">
          <div className="w-10 h-10 rounded-2xl bg-blue-950/60 border border-blue-500/30 flex items-center justify-center">
            <Users className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-blue-400 font-display">{metrics.interviewRate}%</div>
            <div className="text-xs font-bold text-white mt-1">Interview Conversion</div>
            <div className="text-[11px] text-gray-400">{metrics.interviews} active interview stages</div>
          </div>
          <div className="h-1.5 rounded-full bg-[#172033] overflow-hidden">
            <div className="h-full bg-blue-500 rounded-full transition-all duration-700" style={{ width: `${metrics.interviewRate}%` }} />
          </div>
        </div>

        <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-6 space-y-3 shadow-xl">
          <div className="w-10 h-10 rounded-2xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center">
            <Target className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-purple-400 font-display">{metrics.offerRate}%</div>
            <div className="text-xs font-bold text-white mt-1">Offer Rate</div>
            <div className="text-[11px] text-gray-400">{metrics.offers} job offer{metrics.offers !== 1 ? "s" : ""} received</div>
          </div>
          <div className="h-1.5 rounded-full bg-[#172033] overflow-hidden">
            <div className="h-full bg-purple-500 rounded-full transition-all duration-700" style={{ width: `${metrics.offerRate}%` }} />
          </div>
        </div>
      </div>

      {/* Breakdown Section: Pipeline Distribution & Channel Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Status Pipeline Breakdown */}
        <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1a2336] pb-3">
            <h3 className="text-sm font-bold text-white font-display">Application Stage Pipeline</h3>
            <span className="text-xs text-purple-400 font-semibold">{metrics.total} Total</span>
          </div>

          <div className="space-y-3.5">
            {statusStats.map((item, idx) => {
              const pct = metrics.total > 0 ? ((item.count / metrics.total) * 100).toFixed(1) : 0;
              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-medium">{item.label}</span>
                    <span className="font-bold text-white">{item.count} <span className="text-gray-500 font-normal">({pct}%)</span></span>
                  </div>
                  <div className="h-2 rounded-full bg-[#172033] overflow-hidden p-0.5">
                    <div className={`h-full rounded-full ${item.color} transition-all duration-500`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Platform Channel Effectiveness */}
        <div className="rounded-3xl bg-[#0d1424] border border-[#1a2336] p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-[#1a2336] pb-3">
            <h3 className="text-sm font-bold text-white font-display flex items-center gap-2">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span>Application Platforms Breakdown</span>
            </h3>
            <span className="text-xs text-indigo-400 font-semibold">{platformStats.length} Sources</span>
          </div>

          <div className="space-y-3.5">
            {platformStats.map((p, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-300 font-medium">{p.name}</span>
                  <span className="font-bold text-white">{p.count} <span className="text-gray-500 font-normal">({p.pct}%)</span></span>
                </div>
                <div className="h-2 rounded-full bg-[#172033] overflow-hidden p-0.5">
                  <div className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 transition-all duration-500" style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
