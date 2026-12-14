import React from "react";

/**
 * Consistent empty state for tables and cards.
 */
const EmptyState = ({ Icon, title, description, action, className = "" }) => (
  <div
    className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center ${className}`}
  >
    {Icon && (
      <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-ivory text-[#b6ab9c]">
        <Icon className="text-[22px]" />
      </span>
    )}
    <h3 className="font-display text-[20px] text-ink">{title}</h3>
    {description && (
      <p className="mt-1.5 max-w-sm text-[12.5px] leading-6 text-muted">
        {description}
      </p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
