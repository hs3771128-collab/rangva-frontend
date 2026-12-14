import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import {
  FaBoxOpen,
  FaEye,
  FaPen,
  FaRedoAlt,
  FaShoppingCart,
} from "react-icons/fa";
import useOrderFilter, { ORDERS_PAGE_SIZE } from "../../../hooks/useOrderFilter";
import { formatPrice } from "../../../utils/formatPrice";
import { formatDate } from "../../../utils/adminMetrics";
import { imageUrl, isAdminConsole } from "../../../utils";
import { btnIcon, btnSecondary } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import StatusBadge from "../ui/StatusBadge";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import Modal from "../../shared/Modal";
import UpdateOrderForm from "./UpdateOrderForm";

const OrderDetails = ({ order }) => {
  if (!order) return null;

  const items = order.orderItems || [];

  return (
    <div className="space-y-5 py-4">
      <div className="grid grid-cols-2 gap-4 rounded-xl border border-line bg-[#fdfbf8] p-4 text-[12px]">
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">Customer</p>
          <p className="mt-1 break-all font-medium text-ink">{order.email}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">Date</p>
          <p className="mt-1 font-medium text-ink">{formatDate(order.orderDate)}</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">Status</p>
          <p className="mt-1"><StatusBadge status={order.orderStatus} /></p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.12em] text-muted">Payment</p>
          <p className="mt-1 font-medium text-ink">
            {String(order.payment?.paymentMethod || "—").replace(/_/g, " ")}
            {order.payment?.pgStatus ? ` · ${order.payment.pgStatus}` : ""}
          </p>
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          Items ({items.length})
        </h3>
        <ul className="divide-y divide-line rounded-xl border border-line">
          {items.map((item) => (
            <li key={item.orderItemId} className="flex items-center gap-3 p-3">
              <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-line bg-sand">
                {item.product?.image ? (
                  <img
                    src={imageUrl(item.product.image)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] font-semibold text-ink">
                  {item.product?.productName || "Product"}
                </p>
                <p className="text-[11px] text-muted">
                  Qty {item.quantity}
                  {item.variantLabel ? ` · ${item.variantLabel}` : ""}
                  {item.discount ? ` · ${item.discount}% off` : ""}
                </p>
              </div>
              <span className="shrink-0 text-[12.5px] font-semibold text-ink">
                {formatPrice(item.orderedProductPrice)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-4">
        <span className="text-[12px] text-muted">Order total</span>
        <span className="font-display text-[22px] text-ink">
          {formatPrice(order.totalAmount)}
        </span>
      </div>
    </div>
  );
};

const Orders = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user } = useSelector((state) => state.auth);
  const { adminOrder, pagination } = useSelector((state) => state.order);
  const { isLoading, errorMessage } = useSelector((state) => state.errors);

  const isAdmin = isAdminConsole(user);
  const { page, reload } = useOrderFilter({ pageSize: ORDERS_PAGE_SIZE });

  const [viewOrder, setViewOrder] = useState(null);
  const [editOrder, setEditOrder] = useState(null);

  const rows = adminOrder || [];
  const query = `pageNumber=${page}&pageSize=${ORDERS_PAGE_SIZE}&sortBy=orderId&sortOrder=desc`;

  const goToPage = (nextPage) => {
    navigate(`${pathname}?page=${nextPage + 1}`);
  };

  const columns = [
    {
      key: "orderId",
      header: "Order",
      primary: true,
      render: (row) => (
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ivory text-[10.5px] font-semibold text-terra">
            #{row.orderId}
          </span>
          <span className="text-[12px] text-muted">
            {formatDate(row.orderDate)}
          </span>
        </div>
      ),
    },
    {
      key: "email",
      header: "Customer",
      render: (row) => (
        <span className="block max-w-[200px] truncate">{row.email}</span>
      ),
    },
    {
      key: "items",
      header: "Items",
      align: "center",
      mobile: false,
      render: (row) => {
        const items = row.orderItems || [];
        return (
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
            <FaBoxOpen size={10} /> {items.length}
          </span>
        );
      },
    },
    {
      key: "totalAmount",
      header: "Total",
      align: "right",
      render: (row) => (
        <span className="font-semibold text-ink">
          {formatPrice(row.totalAmount)}
        </span>
      ),
    },
    {
      key: "orderStatus",
      header: "Status",
      render: (row) => <StatusBadge status={row.orderStatus} />,
    },
    {
      key: "actions",
      header: "",
      align: "right",
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => setViewOrder(row)}
            className={btnIcon}
            title="Order details"
            aria-label={`View order ${row.orderId}`}
          >
            <FaEye size={11} />
          </button>
          <button
            type="button"
            onClick={() => setEditOrder(row)}
            className={btnIcon}
            title="Update status"
            aria-label={`Update order ${row.orderId}`}
          >
            <FaPen size={10} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Sales"
        title={isAdmin ? "All orders" : "My orders"}
        description={
          isAdmin
            ? "Store ke saare orders — status update aur poori tafseel yahin se."
            : "Aapke products wale orders."
        }
      >
        <button type="button" onClick={reload} className={btnSecondary}>
          <FaRedoAlt size={11} /> Refresh
        </button>
      </PageHeader>

      {errorMessage && !isLoading ? (
        <InlineError message={errorMessage} onRetry={reload} />
      ) : (
        <AdminTable
          columns={columns}
          rows={rows}
          keyField="orderId"
          loading={isLoading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaShoppingCart}
              title="No orders placed yet"
              description="Jab customer order karega, woh yahan turant nazar aayega."
            />
          }
          footer={
            rows.length > 0 ? (
              <Pagination
                page={pagination?.pageNumber ?? page}
                totalPages={pagination?.totalPages ?? 0}
                totalElements={pagination?.totalElements ?? 0}
                pageSize={pagination?.pageSize || ORDERS_PAGE_SIZE}
                onChange={goToPage}
              />
            ) : null
          }
        />
      )}

      <Modal
        open={Boolean(viewOrder)}
        setOpen={() => setViewOrder(null)}
        title="Order details"
      >
        <OrderDetails order={viewOrder} />
      </Modal>

      <Modal
        open={Boolean(editOrder)}
        setOpen={() => setEditOrder(null)}
        title="Update order status"
      >
        <UpdateOrderForm
          setOpen={() => setEditOrder(null)}
          selectedItem={editOrder}
          refreshQuery={query}
        />
      </Modal>
    </div>
  );
};

export default Orders;
