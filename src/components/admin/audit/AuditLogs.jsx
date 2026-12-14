import React, { useCallback, useEffect, useMemo, useState } from "react";
import { FaHistory, FaRedoAlt, FaSearch } from "react-icons/fa";
import api from "../../../api/api";
import { btnPrimary, btnSecondary, inputClass } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";

const PAGE_SIZE = 20;

const when = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const actionTone = (action) => {
  const value = String(action || "").toUpperCase();
  if (value.includes("DELETE") || value.includes("SUSPEND") || value.includes("REFUND")) {
    return "border-[#f3cdc8] bg-[#fbe6e4] text-[#9c3126]";
  }
  if (value.includes("CREATED") || value.includes("ACTIVATE")) {
    return "border-[#d5e2cd] bg-[#e9efe5] text-[#4d6647]";
  }
  return "border-line bg-ivory text-muted";
};

const AuditLogs = () => {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        pageNumber: String(page),
        pageSize: String(PAGE_SIZE),
      });
      if (appliedQuery) params.set("q", appliedQuery);
      const { data } = await api.get(`/admin/audit-logs?${params.toString()}`);
      setRows(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.description ||
          "Audit log load nahi hua",
      );
    } finally {
      setLoading(false);
    }
  }, [page, appliedQuery]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const reload = () => setRefreshKey((key) => key + 1);

  const columns = useMemo(
    () => [
      {
        key: "createdAt",
        header: "When",
        primary: true,
        render: (row) => (
          <div className="min-w-0">
            <p className="font-medium text-ink">{when(row.createdAt)}</p>
            <p className="truncate text-[11px] text-muted">
              {row.actorUsername || "system"} ·{" "}
              {String(row.actorRole || "—").replace("ROLE_", "")}
            </p>
          </div>
        ),
      },
      {
        key: "action",
        header: "Action",
        render: (row) => (
          <span
            className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] ${actionTone(
              row.action,
            )}`}
          >
            {String(row.action || "—").replace(/_/g, " ")}
          </span>
        ),
      },
      {
        key: "target",
        header: "Target",
        render: (row) =>
          `${row.targetType || "—"}${row.targetId ? ` #${row.targetId}` : ""}`,
      },
      {
        key: "details",
        header: "Details",
        render: (row) => (
          <span className="block max-w-[320px] text-[12px] text-muted">
            {row.details || "—"}
          </span>
        ),
      },
      {
        key: "ipAddress",
        header: "IP",
        mobile: false,
        render: (row) => (
          <span className="text-[11.5px] text-muted">{row.ipAddress || "—"}</span>
        ),
      },
    ],
    [],
  );

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Audit log"
        description="Sensitive actions ka permanent trail — role changes, suspensions, seller approvals, refunds, order aur product changes. Rows edit nahi hoti."
      >
        <button type="button" onClick={reload} className={btnSecondary}>
          <FaRedoAlt size={11} /> Refresh
        </button>
      </PageHeader>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setPage(0);
          setAppliedQuery(query.trim());
        }}
        className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Action, actor ya target search karein"
            className={`${inputClass} pl-8`}
          />
        </div>
        <button type="submit" className={btnPrimary}>
          Search
        </button>
      </form>

      {error && !loading ? (
        <InlineError message={error} onRetry={reload} />
      ) : (
        <AdminTable
          columns={columns}
          rows={rows}
          keyField="auditId"
          loading={loading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaHistory}
              title="Abhi koi audit entry nahi"
              description="Role changes, refunds aur order updates yahan record honge."
            />
          }
          footer={
            rows.length > 0 ? (
              <Pagination
                page={page}
                totalPages={totalPages}
                totalElements={totalElements}
                pageSize={PAGE_SIZE}
                onChange={setPage}
              />
            ) : null
          }
        />
      )}
    </div>
  );
};

export default AuditLogs;
