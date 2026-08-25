"use client";

export default function QuickStatsWidget({ stats }) {
  const defaultStats = {
    thisMonth: 12,
    responseReceived: 11,
    pendingAssignments: 3,
    followUpsDue: 4,
    overdueFollowUps: 1,
    responseRate: 26.2,
  };

  const data = { ...defaultStats, ...stats };

  const rows = [
    { label: "Applications This Month", value: data.thisMonth, color: "text-gray-200" },
    { label: "Response Received", value: data.responseReceived, color: "text-gray-200" },
    { label: "Pending Assignments", value: data.pendingAssignments, color: "text-gray-200" },
    { label: "Follow-ups Due", value: data.followUpsDue, color: "text-gray-200" },
    { label: "Overdue Follow-ups", value: data.overdueFollowUps, color: "text-rose-400 font-semibold" },
  ];

  return (
    <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-5">
      <h3 className="text-sm font-semibold text-white font-display mb-4">Quick Stats</h3>

      <div className="space-y-3 mb-6">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <span className="text-gray-400">{r.label}</span>
            <span className={`font-semibold font-display ${r.color}`}>{r.value}</span>
          </div>
        ))}
      </div>

      {/* Response Rate Bar */}
      <div className="pt-4 border-t border-[#1a2336] space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-300 font-medium">Response Rate</span>
          <span className="text-white font-bold font-display">{data.responseRate}%</span>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-2 rounded-full bg-[#172033] overflow-hidden p-0.5">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 shadow-sm shadow-purple-500/50"
            style={{ width: `${Math.min(100, Math.max(0, data.responseRate))}%` }}
          />
        </div>
      </div>
    </div>
  );
}
