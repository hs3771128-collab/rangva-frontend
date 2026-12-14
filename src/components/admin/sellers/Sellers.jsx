import React, { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaEye,
  FaShoppingCart,
  FaStore,
  FaTimes,
  FaUserPlus,
} from "react-icons/fa";

import useSellerFilter from "./useSellerFilter";
import { btnIcon, btnPrimary } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import StatusBadge from "../ui/StatusBadge";
import Modal from "../../shared/Modal";
import AddSellerForm from "./AddSellerForm";
import api from "../../../api/api";
import { formatPrice } from "../../../utils/formatPrice";
import { formatDate } from "../../../utils/adminMetrics";

const Stat = ({ label, value }) => (
  <div className="rounded-xl border border-line bg-[#fdfbf8] px-4 py-3">
    <p className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
      {label}
    </p>
    <p className="mt-1 font-display text-[20px] leading-none text-ink">{value}</p>
  </div>
);

const SellerWorkspace = ({ seller, onClose }) => {
  const [tab, setTab] = useState("products");
  const [analytics, setAnalytics] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [a, p, o] = await Promise.all([
        api.get(`/admin/sellers/${seller.id}/analytics`),
        api.get(`/admin/sellers/${seller.id}/products?pageNumber=0&pageSize=50`),
        api.get(`/admin/sellers/${seller.id}/orders?pageNumber=0&pageSize=50`),
      ]);
      setAnalytics(a.data);
      setProducts(p.data.content || []);
      setOrders(o.data.content || []);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          err?.response?.data?.description ||
          "Seller workspace load nahi hua",
      );
    } finally {
      setLoading(false);
    }
  }, [seller.id]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="py-4">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-terra">
            Seller workspace
          </p>
          <p className="font-display text-[20px] text-ink">{seller.username}</p>
          <p className="text-[11.5px] text-muted">{seller.email}</p>
        </div>
        <button type="button" onClick={onClose} className={btnIcon} aria-label="Close">
          <FaTimes size={11} />
        </button>
      </div>

      {loading ? (
        <p className="text-[12.5px] text-muted">Loading seller data…</p>
      ) : error ? (
        <InlineError message={error} onRetry={load} />
      ) : (
        <>
          <div className="mb-4 grid grid-cols-3 gap-2">
            <Stat label="Products" value={analytics?.productCount ?? 0} />
            <Stat label="Orders" value={analytics?.totalOrders ?? 0} />
            <Stat label="Revenue" value={formatPrice(analytics?.totalRevenue ?? 0)} />
          </div>

          <div className="mb-3 flex items-center gap-1 rounded-lg border border-line p-0.5">
            {[
              { key: "products", label: "Products", Icon: FaBoxOpen },
              { key: "orders", label: "Orders", Icon: FaShoppingCart },
            ].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                  tab === item.key ? "bg-ink text-white" : "text-muted hover:text-ink"
                }`}
              >
                <item.Icon size={10} /> {item.label}
              </button>
            ))}
          </div>

          {tab === "products" ? (
            products.length === 0 ? (
              <p className="rounded-xl border border-dashed border-line bg-white p-6 text-center text-[12.5px] text-muted">
                Is seller ke koi products nahi.
              </p>
            ) : (
              <ul className="max-h-[45vh] divide-y divide-line overflow-y-auto rounded-xl border border-line">
                {products.map((product) => (
                  <li key={product.productId} className="flex items-center justify-between gap-3 p-3">
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-ink">
                        {product.productName}
                      </p>
                      <p className="text-[11px] text-muted">
                        {product.categoryName || "—"} · stock {product.quantity ?? 0}
                      </p>
                    </div>
                    <span className="shrink-0 text-[12px] font-semibold text-ink">
                      {formatPrice(product.specialPrice ?? product.price)}
                    </span>
                  </li>
                ))}
              </ul>
            )
          ) : orders.length === 0 ? (
            <p className="rounded-xl border border-dashed border-line bg-white p-6 text-center text-[12.5px] text-muted">
              Is seller ke products wale koi orders nahi.
            </p>
          ) : (
            <ul className="max-h-[45vh] divide-y divide-line overflow-y-auto rounded-xl border border-line">
              {orders.map((order) => (
                <li key={order.orderId} className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold text-ink">
                      #{order.orderId} · {order.email}
                    </p>
                    <p className="text-[11px] text-muted">
                      {formatDate(order.orderDate)} · {formatPrice(order.totalAmount)}
                    </p>
                  </div>
                  <StatusBadge status={order.orderStatus} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
};

const Sellers = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [openModal, setOpenModal] = useState(false);
  const [workspace, setWorkspace] = useState(null);
  const { sellers, pagination } = useSelector((state) => state.seller);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);

  useSellerFilter();

  const rows = (sellers || []).map((item) => ({
    id: item.userId,
    username: item.username,
    email: item.email,
  }));

  const goToPage = (nextPage) => {
    navigate(`${pathname}?page=${nextPage + 1}`);
  };

  const columns = [
    {
      key: "username",
      header: "Seller",
      primary: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-semibold uppercase text-white">
            {(row.username || "S").slice(0, 1)}
          </span>
          <span className="font-medium text-ink">{row.username}</span>
        </div>
      ),
    },
    {
      key: "email",
      header: "Email",
      render: (row) => (
        <span className="block max-w-[240px] truncate">{row.email}</span>
      ),
    },
    {
      key: "id",
      header: "Account ID",
      align: "right",
      mobile: false,
      render: (row) => <span className="text-[12px] text-muted">#{row.id}</span>,
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (row) => (
        <button
          type="button"
          onClick={() => setWorkspace(row)}
          className={btnIcon}
          title="Open seller workspace"
          aria-label={`Manage ${row.username}`}
        >
          <FaEye size={11} />
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Sales"
        title="Sellers"
        description="Seller accounts manage karein. Seller workspace se kisi bhi seller ke products, orders aur revenue dekhein — normal seller ki ownership security barqarar rehti hai."
      >
        <button
          type="button"
          onClick={() => setOpenModal(true)}
          className={btnPrimary}
        >
          <FaUserPlus size={11} /> Add seller
        </button>
      </PageHeader>

      {errorMessage && !isLoading ? (
        <InlineError message={errorMessage} />
      ) : (
        <AdminTable
          columns={columns}
          rows={rows}
          loading={isLoading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaStore}
              title="No sellers yet"
              description="Apna pehla seller account add karein."
              action={
                <button
                  type="button"
                  onClick={() => setOpenModal(true)}
                  className={btnPrimary}
                >
                  <FaUserPlus size={11} /> Add seller
                </button>
              }
            />
          }
          footer={
            rows.length > 0 ? (
              <Pagination
                page={pagination?.pageNumber ?? 0}
                totalPages={pagination?.totalPages ?? 0}
                totalElements={pagination?.totalElements ?? 0}
                pageSize={pagination?.pageSize || 12}
                onChange={goToPage}
              />
            ) : null
          }
        />
      )}

      <Modal
        open={Boolean(workspace)}
        setOpen={() => setWorkspace(null)}
        title="Seller workspace"
      >
        {workspace && (
          <SellerWorkspace seller={workspace} onClose={() => setWorkspace(null)} />
        )}
      </Modal>

      <Modal open={openModal} setOpen={setOpenModal} title="Add new seller">
        <AddSellerForm setOpen={setOpenModal} />
      </Modal>
    </div>
  );
};

export default Sellers;
