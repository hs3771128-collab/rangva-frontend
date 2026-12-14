import React from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const range = (start, end) => {
  const values = [];
  for (let value = start; value <= end; value += 1) values.push(value);
  return values;
};

/**
 * Server-side pagination footer. `page` is 0-based, matching the API.
 */
const Pagination = ({ page = 0, totalPages = 0, totalElements = 0, pageSize = 12, onChange }) => {
  const safeTotalPages = Math.max(0, Number(totalPages) || 0);
  const from = totalElements === 0 ? 0 : page * pageSize + 1;
  const to = Math.min(totalElements, (page + 1) * pageSize);

  const windowSize = 2;
  let pages = range(
    Math.max(0, page - windowSize),
    Math.min(safeTotalPages - 1, page + windowSize),
  );
  if (pages.length === 0) pages = [0];

  return (
    <div className="flex flex-col-reverse items-center justify-between gap-3 sm:flex-row">
      <p className="text-[11.5px] text-muted">
        Showing <span className="font-semibold text-ink">{from}</span>–
        <span className="font-semibold text-ink">{to}</span> of{" "}
        <span className="font-semibold text-ink">{totalElements || 0}</span>
      </p>

      {safeTotalPages > 1 && (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange?.(Math.max(0, page - 1))}
            disabled={page <= 0}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-ink disabled:opacity-35"
            aria-label="Previous page"
          >
            <FaChevronLeft size={10} />
          </button>

          {pages[0] > 0 && (
            <>
              <button
                type="button"
                onClick={() => onChange?.(0)}
                className="grid h-8 min-w-8 place-items-center rounded-lg border border-line bg-white px-2 text-[11.5px] text-ink hover:border-ink"
              >
                1
              </button>
              {pages[0] > 1 && <span className="px-1 text-[11px] text-muted">…</span>}
            </>
          )}

          {pages.map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              onClick={() => onChange?.(pageNumber)}
              aria-current={pageNumber === page ? "page" : undefined}
              className={`grid h-8 min-w-8 place-items-center rounded-lg border px-2 text-[11.5px] font-medium transition-colors ${
                pageNumber === page
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink hover:border-ink"
              }`}
            >
              {pageNumber + 1}
            </button>
          ))}

          {pages[pages.length - 1] < safeTotalPages - 1 && (
            <>
              {pages[pages.length - 1] < safeTotalPages - 2 && (
                <span className="px-1 text-[11px] text-muted">…</span>
              )}
              <button
                type="button"
                onClick={() => onChange?.(safeTotalPages - 1)}
                className="grid h-8 min-w-8 place-items-center rounded-lg border border-line bg-white px-2 text-[11.5px] text-ink hover:border-ink"
              >
                {safeTotalPages}
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => onChange?.(Math.min(safeTotalPages - 1, page + 1))}
            disabled={page >= safeTotalPages - 1}
            className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-ink transition-colors hover:border-ink disabled:opacity-35"
            aria-label="Next page"
          >
            <FaChevronRight size={10} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Pagination;
