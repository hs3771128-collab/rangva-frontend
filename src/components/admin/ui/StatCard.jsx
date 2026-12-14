import React from "react";

const toneMap = {
  default: {
    iconBox: "bg-ivory text-ink",
    value: "text-ink",
    accent: "bg-line",
  },
  terra: {
    iconBox: "bg-[#f7e6e1] text-terra",
    value: "text-ink",
    accent: "bg-terra",
  },
  gold: {
    iconBox: "bg-[#f8f1d9] text-[#9a7a18]",
    value: "text-ink",
    accent: "bg-gold",
  },
  sage: {
    iconBox: "bg-[#e9efe5] text-[#5f7559]",
    value: "text-ink",
    accent: "bg-sage",
  },
  danger: {
    iconBox: "bg-[#fbe6e4] text-red-600",
    value: "text-ink",
    accent: "bg-red-500",
  },
};

/**
 * One dashboard statistic. `value` is already formatted (e.g. "Rs. 5,520").
 */
const StatCard = ({ label, value, hint, Icon, tone = "default" }) => {
  const colors = toneMap[tone] || toneMap.default;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(28,26,23,0.04)]">
      <span className={`absolute left-0 top-0 h-full w-[3px] ${colors.accent}`} />
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
          {label}
        </p>
        {Icon && (
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${colors.iconBox}`}
          >
            <Icon className="text-[15px]" />
          </span>
        )}
      </div>
      <p className={`mt-3 font-display text-[26px] leading-none ${colors.value}`}>
        {value}
      </p>
      {hint && <p className="mt-2 text-[11px] leading-5 text-muted">{hint}</p>}
    </div>
  );
};

export default StatCard;
