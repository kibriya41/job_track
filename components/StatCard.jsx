"use client";

export default function StatCard({
  icon: Icon,
  label,
  value,
  subtitle,
  colorTheme = "purple",
  sparklinePath,
}) {
  const themes = {
    purple: {
      iconBg: "bg-purple-950/80 text-purple-400 border border-purple-800/50",
      stroke: "#a855f7",
    },
    yellow: {
      iconBg: "bg-amber-950/80 text-amber-400 border border-amber-800/50",
      stroke: "#f59e0b",
    },
    green: {
      iconBg: "bg-emerald-950/80 text-emerald-400 border border-emerald-800/50",
      stroke: "#10b981",
    },
    blue: {
      iconBg: "bg-blue-950/80 text-blue-400 border border-blue-800/50",
      stroke: "#3b82f6",
    },
    red: {
      iconBg: "bg-rose-950/80 text-rose-400 border border-rose-800/50",
      stroke: "#ef4444",
    },
  };

  const currentTheme = themes[colorTheme] || themes.purple;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#0f1524] border border-[#1a2336] p-4 flex flex-col justify-between hover:border-gray-700/60 transition-all duration-200 group">
      <div>
        {/* Top Header: Icon & Label */}
        <div className="flex items-center gap-3 mb-3">
          {Icon && (
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${currentTheme.iconBg}`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
          <span className="text-[11px] font-medium text-gray-400 leading-tight">{label}</span>
        </div>

        {/* Value */}
        <div className="text-2xl font-bold font-display text-white mb-1 tracking-tight">
          {value}
        </div>

        {/* Subtitle */}
        <div className="text-[11px] font-medium text-gray-400">
          {subtitle}
        </div>
      </div>

      {/* Sparkline SVG curve */}
      <div className="mt-3 w-full h-8 overflow-hidden">
        <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
          <path
            d={sparklinePath || "M0 25 Q 25 15, 50 20 T 100 10"}
            fill="none"
            stroke={currentTheme.stroke}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

