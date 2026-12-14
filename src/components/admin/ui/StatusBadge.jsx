import React from "react";

const statusTone = {
  pending: "bg-[#fdf3dc] text-[#8a6410] border-[#f2e0b3]",
  "pending payment": "bg-[#fdf3dc] text-[#8a6410] border-[#f2e0b3]",
  "pending_payment": "bg-[#fdf3dc] text-[#8a6410] border-[#f2e0b3]",
  placed: "bg-[#e8eef8] text-[#34527f] border-[#cddbf0]",
  processing: "bg-[#e8eef8] text-[#34527f] border-[#cddbf0]",
  accepted: "bg-[#e9efe5] text-[#4d6647] border-[#d5e2cd]",
  confirmed: "bg-[#e9efe5] text-[#4d6647] border-[#d5e2cd]",
  shipped: "bg-[#ece9f7] text-[#55478a] border-[#d9d2ee]",
  "out for delivery": "bg-[#ece9f7] text-[#55478a] border-[#d9d2ee]",
  packed: "bg-[#e8eef8] text-[#34527f] border-[#cddbf0]",
  delivered: "bg-[#e9efe5] text-[#4d6647] border-[#d5e2cd]",
  paid: "bg-[#e9efe5] text-[#4d6647] border-[#d5e2cd]",
  "return requested": "bg-[#fdf3dc] text-[#8a6410] border-[#f2e0b3]",
  returned: "bg-[#fdf3dc] text-[#8a6410] border-[#f2e0b3]",
  "refund pending": "bg-[#fdf3dc] text-[#8a6410] border-[#f2e0b3]",
  refunded: "bg-[#e9efe5] text-[#4d6647] border-[#d5e2cd]",
  cancelled: "bg-[#fbe6e4] text-[#9c3126] border-[#f3cdc8]",
  canceled: "bg-[#fbe6e4] text-[#9c3126] border-[#f3cdc8]",
  "payment failed": "bg-[#fbe6e4] text-[#9c3126] border-[#f3cdc8]",
  failed: "bg-[#fbe6e4] text-[#9c3126] border-[#f3cdc8]",
};

const fallback = "bg-[#f1ece5] text-[#6b6258] border-line";

/**
 * Small pill for order / payment statuses. Unknown values still render
 * instead of disappearing, so new backend statuses never break the table.
 */
const StatusBadge = ({ status, className = "" }) => {
  const label = status ? String(status).replace(/_/g, " ") : "Unknown";
  const tone = statusTone[label.toLowerCase()] || fallback;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold capitalize tracking-[0.04em] ${tone} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label}
    </span>
  );
};

export default StatusBadge;
