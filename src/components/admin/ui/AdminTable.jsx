import React from "react";

const Skeleton = ({ rows = 5 }) => (
  <div className="divide-y divide-line">
    {Array.from({ length: rows }).map((_, index) => (
      <div key={index} className="flex items-center gap-4 px-4 py-4">
        <div className="h-10 w-10 shrink-0 animate-pulse rounded-lg bg-sand" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-1/3 animate-pulse rounded bg-sand" />
          <div className="h-2.5 w-1/5 animate-pulse rounded bg-sand/70" />
        </div>
        <div className="hidden h-3 w-20 animate-pulse rounded bg-sand sm:block" />
        <div className="h-7 w-16 animate-pulse rounded-full bg-sand" />
      </div>
    ))}
  </div>
);

const alignClass = (align) =>
  align === "right" ? "text-right" : align === "center" ? "text-center" : "text-left";

const cellValue = (column, row) =>
  column.render ? column.render(row) : row[column.key];

/**
 * Lightweight, responsive admin table.
 *
 * Desktop renders a normal table; below `md` every row becomes a card so the
 * console never needs horizontal page scrolling. Columns with
 * `mobile: false` are hidden in the card view.
 */
const AdminTable = ({
  columns,
  rows,
  keyField = "id",
  loading = false,
  empty = null,
  footer = null,
}) => {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-line bg-white">
        <Skeleton />
      </div>
    );
  }

  if (!rows || rows.length === 0) {
    return empty;
  }

  const primaryColumn = columns.find((column) => column.primary) || columns[0];
  const actionColumn = columns.find((column) => column.key === "actions");

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(28,26,23,0.04)]">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-[#faf8f5]">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`whitespace-nowrap px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted ${alignClass(
                    column.align,
                  )} ${column.headerClassName || ""}`}
                  style={column.width ? { width: column.width } : undefined}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((row, index) => (
              <tr
                key={row[keyField] ?? index}
                className="align-middle transition-colors hover:bg-ivory/60"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 py-3 text-[13px] text-ink ${alignClass(
                      column.align,
                    )} ${column.className || ""}`}
                  >
                    {cellValue(column, row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-line md:hidden">
        {rows.map((row, index) => (
          <div key={row[keyField] ?? index} className="space-y-3 p-4">
            <div className="text-[13px] font-semibold text-ink">
              {cellValue(primaryColumn, row)}
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
              {columns
                .filter(
                  (column) =>
                    column !== primaryColumn &&
                    column.key !== "actions" &&
                    column.mobile !== false,
                )
                .map((column) => (
                  <div key={column.key} className="min-w-0">
                    <dt className="text-[9.5px] uppercase tracking-[0.1em] text-muted">
                      {column.header}
                    </dt>
                    <dd className="mt-0.5 truncate text-[12px] text-ink">
                      {cellValue(column, row)}
                    </dd>
                  </div>
                ))}
            </dl>

            {actionColumn && (
              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
                {actionColumn.render(row)}
              </div>
            )}
          </div>
        ))}
      </div>

      {footer && <div className="border-t border-line bg-[#fdfbf8] px-4 py-3">{footer}</div>}
    </div>
  );
};

export default AdminTable;
