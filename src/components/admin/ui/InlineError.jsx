import React from "react";
import { FaExclamationTriangle, FaRedoAlt } from "react-icons/fa";
import { btnSecondary } from "./styles";

/**
 * Inline error card with a retry action. Used instead of replacing the whole
 * page with an error screen, so navigation stays usable.
 */
const InlineError = ({ message, onRetry }) => (
  <div className="flex flex-col items-start gap-3 rounded-2xl border border-[#f3cdc8] bg-[#fdf3f2] p-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-start gap-3">
      <FaExclamationTriangle className="mt-0.5 text-terra" />
      <div>
        <p className="text-[13px] font-semibold text-ink">
          Data load nahi ho saka
        </p>
        <p className="mt-1 text-[12px] text-[#7a5c55]">
          {message || "Backend se rabta nahi hua. Dobara koshish karein."}
        </p>
      </div>
    </div>
    {onRetry && (
      <button type="button" onClick={onRetry} className={btnSecondary}>
        <FaRedoAlt size={11} /> Retry
      </button>
    )}
  </div>
);

export default InlineError;
