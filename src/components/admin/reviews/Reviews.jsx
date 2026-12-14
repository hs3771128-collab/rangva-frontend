import React, { useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { FaRedoAlt, FaStar, FaTrash } from "react-icons/fa";
import api from "../../../api/api";
import { formatDate } from "../../../utils/adminMetrics";
import { btnIcon, btnPrimary, btnSecondary } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import Modal from "../../shared/Modal";

const PAGE_SIZE = 20;

const Stars = ({ rating = 0 }) => (
  <span className="inline-flex items-center gap-0.5 text-[#b08524]">
    {[1, 2, 3, 4, 5].map((value) => (
      <FaStar
        key={value}
        size={10}
        className={value <= rating ? "opacity-100" : "opacity-20"}
      />
    ))}
  </span>
);

const Reviews = () => {
  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.get(
        `/admin/reviews?pageNumber=${page}&pageSize=${PAGE_SIZE}`,
      );
      setRows(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.description ||
          "Reviews load nahi hue",
      );
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const reload = () => setRefreshKey((key) => key + 1);

  const confirmDelete = async () => {
    if (!target) return;
    setBusy(true);
    try {
      await api.delete(`/admin/reviews/${target.reviewId}`);
      toast.success("Review delete ho gaya");
      setTarget(null);
      reload();
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          err?.response?.data?.description ||
          "Review delete nahi hua",
      );
    } finally {
      setBusy(false);
    }
  };

  const columns = useMemo(
    () => [
      {
        key: "productName",
        header: "Product",
        primary: true,
        render: (row) => (
          <div className="min-w-0">
            <p className="truncate font-medium text-ink">
              {row.productName || `Product #${row.productId}`}
            </p>
            <p className="text-[11px] text-muted">
              {row.userName || "Customer"} · {formatDate(row.createdAt)}
            </p>
          </div>
        ),
      },
      {
        key: "rating",
        header: "Rating",
        render: (row) => <Stars rating={row.rating} />,
      },
      {
        key: "title",
        header: "Review",
        render: (row) => (
          <div className="max-w-[360px]">
            <p className="truncate text-[12.5px] font-medium text-ink">
              {row.title || "—"}
            </p>
            <p className="line-clamp-2 text-[11.5px] text-muted">
              {row.comment || "—"}
            </p>
          </div>
        ),
      },
      {
        key: "verifiedPurchase",
        header: "Verified",
        mobile: false,
        render: (row) =>
          row.verifiedPurchase ? (
            <span className="rounded-full border border-[#d5e2cd] bg-[#e9efe5] px-2 py-0.5 text-[10px] font-semibold text-[#4d6647]">
              Yes
            </span>
          ) : (
            <span className="text-[11px] text-muted">—</span>
          ),
      },
      {
        key: "actions",
        header: "",
        align: "right",
        render: (row) => (
          <button
            type="button"
            onClick={() => setTarget(row)}
            className={`${btnIcon} text-red-600 hover:border-red-300`}
            title="Delete review"
            aria-label={`Delete review ${row.reviewId}`}
          >
            <FaTrash size={10} />
          </button>
        ),
      },
    ],
    [],
  );

  return (
    <div>
      <PageHeader
        eyebrow="Catalog"
        title="Reviews"
        description="Customer reviews moderate karein. Delete karne se product ki rating bhi update ho jati hai."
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
          keyField="reviewId"
          loading={loading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaStar}
              title="Koi review nahi"
              description="Customers ke reviews yahan moderate karne ke liye aayenge."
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

      <Modal open={Boolean(target)} setOpen={() => setTarget(null)} title="Delete review">
        <div className="space-y-5 py-4">
          <p className="text-[13px] leading-6 text-ink">
            <strong>{target?.userName}</strong> ka review delete karein? Yeh action
            permanent hai aur product rating dobara calculate hogi.
          </p>
          <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
            <button type="button" onClick={() => setTarget(null)} className={btnSecondary}>
              Cancel
            </button>
            <button type="button" onClick={confirmDelete} disabled={busy} className={btnPrimary}>
              {busy ? "Deleting…" : "Delete review"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Reviews;
