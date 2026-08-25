"use client";

import { Calendar, AlertCircle } from "lucide-react";

export default function FollowUpsWidget({ items }) {
  const defaultItems = [
    {
      group: "Today",
      company: "Acme Corp",
      role: "Frontend Developer",
      date: "Aug 28",
      status: "normal",
    },
    {
      group: "Tomorrow",
      company: "TechNova Ltd.",
      role: "Backend Developer",
      date: "Aug 29",
      status: "normal",
    },
    {
      group: "Upcoming",
      company: "Zillion Tech",
      role: "Software Engineer",
      date: "Aug 30",
      status: "normal",
    },
    {
      group: "Overdue",
      company: "CodeNext",
      role: "Full Stack Developer",
      date: "Aug 20",
      status: "overdue",
    },
  ];

  const list = items && items.length > 0 ? items : defaultItems;

  return (
    <div className="rounded-2xl bg-[#0f1524] border border-[#1a2336] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-white font-display">Follow-ups</h3>
        <button className="text-xs text-purple-400 hover:text-purple-300 font-medium transition">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {list.map((item, idx) => {
          const isOverdue = item.status === "overdue" || item.group === "Overdue";

          return (
            <div key={idx} className="space-y-1.5">
              <span className={`text-[11px] font-semibold tracking-wide uppercase ${isOverdue ? "text-rose-400" : "text-gray-400"}`}>
                {item.group}
              </span>
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#141b2d] border border-[#1d273c]/60 hover:border-gray-700/60 transition">
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${isOverdue ? "bg-rose-500 animate-pulse" : "bg-amber-400"}`} />
                  <div className="overflow-hidden">
                    <div className="text-xs font-semibold text-gray-200 truncate">
                      {item.company}
                    </div>
                    <div className="text-[11px] text-gray-400 truncate">
                      {item.role}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0 text-[11px]">
                  <span className={isOverdue ? "text-rose-400 font-medium" : "text-gray-400"}>
                    {item.date}
                  </span>
                  {isOverdue ? (
                    <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                  ) : (
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
