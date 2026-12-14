import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { FaCreditCard, FaRedoAlt, FaUndoAlt } from "react-icons/fa";
import api from "../../../api/api";
import { formatPrice } from "../../../utils/formatPrice";
import { formatDate } from "../../../utils/adminMetrics";
import { isSuperAdmin } from "../../../utils";
import { btnIcon, btnPrimary, btnSecondary } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import StatusBadge from "../ui/StatusBadge";
import Modal from "../../shared/Modal";

const PAGE_SIZE = 20;

const Payments = () => {
  const { user } = useSelector((state) => state.auth);
  const canRefund = isSuperAdmin(user);

  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refund, setRefund] = useState(null);
  const [busy, setBusy] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(
        `/admin/payments?pageNumber=${page}&pageSize=${PAGE_SIZE}`,
      );
      setRows(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.description ||
          "Payments load nahi hue",
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const reload = () => setRefreshKey((key) => key + 1);

  const confirmRefund = async () => {
    if (!refund) return;
    setBusy(true);
    try {
      await api.put(`/admin/payments/${refund.paymentId}/refund`);
      toast.success("Refund mark ho gaya");
      setRefund(null);
      reload();
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          err?.response?.data?.description ||
          "Refund fail hua",
      );
    } finally {
      setBusy(false);
    }
  };

  const columns = useMemo(
    () => [
      {
        key: "paymentId",
        header: "Payment",
        primary: true,
        render: (row) => (
          <div className="min-w-0">
            <p className="font-medium text-ink">#{row.paymentId}</p>
            <p className="truncate text-[11px] text-muted">
              Order #{row.orderId ?? "—"} · {formatDate(row.orderDate)}
            </p>
          </div>
        ),
      },
      {
        key: "customerEmail",
        header: "Customer",
        render: (row) => (
          <span className="block max-w-[200px] truncate">{row.customerEmail || "—"}</span>
        ),
      },
      {
        key: "paymentMethod",
        header: "Method",
        render: (row) => (
          <span className="text-[12px]">
            {String(row.paymentMethod || "—").replace(/_/g, " ")}
          </span>
        ),
      },
      {
        key: "totalAmount",
        header: "Amount",
        align: "right",
        render: (row) => (
          <span className="font-semibold text-ink">{formatPrice(row.totalAmount)}</span>
        ),
      },
      {
        key: "pgStatus",
        header: "Payment",
        render: (row) => <StatusBadge status={row.pgStatus || "PENDING"} />,
      },
      {
        key: "orderStatus",
        header: "Order",
        render: (row) => <StatusBadge status={row.orderStatus} />,
      },
      ...(canRefund
        ? [
            {
              key: "actions",
              header: "",
              align: "right",
              render: (row) => (
                <button
                  type="button"
                  onClick={() => setRefund(row)}
                  disabled={String(row.pgStatus || "").toUpperCase() === "REFUNDED"}
                  className={`${btnIcon} text-terra`}
                  title="Mark refunded"
                  aria-label={`Refund payment ${row.paymentId}`}
                >
                  <FaUndoAlt size={11} />
                </button>
              ),
            },
          ]
        : []),
    ],
    [canRefund],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Sales"
        title="Payments & refunds"
        description="Cash on Delivery aur online payments ka record. Refund sirf Super Admin process kar sakta hai; action audit log me record hota hai."
      >
        <button type="button" onClick={reload} className={btnSecondary}>
          <FaRedoAlt size={11} /> Refresh
        </button>
      </PageHeader>

      {error && !loading ? (
        <InlineError message={error} onRetry={reload} />
      ) : (
        <AdminTable
          columns={columns}
          rows={rows}
          keyField="paymentId"
          loading={loading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaCreditCard}
              title="Koi payment record nahi"
              description="Orders place hone par payment rows yahan aayengi."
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

      <Modal open={Boolean(refund)} setOpen={() => setRefund(null)} title="Process refund">
        <div className="space-y-5 py-4">
          <p className="text-[13px] leading-6 text-ink">
            Payment <strong>#{refund?.paymentId}</strong> ko <strong>REFUNDED</strong>{" "}
            mark karein? Order status bhi REFUNDED ho jayega.
          </p>
          <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
            <button type="button" onClick={() => setRefund(null)} className={btnSecondary}>
              Cancel
            </button>
            <button type="button" onClick={confirmRefund} disabled={busy} className={btnPrimary}>
              {busy ? "Processing…" : "Confirm refund"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Payments;
