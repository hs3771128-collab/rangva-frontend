import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { updateOrderStatusFromDashboard } from "../../../store/actions";
import { isAdminConsole } from "../../../utils";
import { selectClass, btnPrimary, btnSecondary } from "../ui/styles";

const ORDER_STATUSES = [
  "PLACED",
  "PENDING_PAYMENT",
  "CONFIRMED",
  "PROCESSING",
  "PACKED",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
  "RETURN_REQUESTED",
  "RETURNED",
  "REFUND_PENDING",
  "REFUNDED",
];

const UpdateOrderForm = ({
  setOpen,
  selectedItem,
  refreshQuery = "",
}) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const isAdmin = isAdminConsole(user);

  const [orderStatus, setOrderStatus] = useState(
    selectedItem?.orderStatus || "Pending",
  );
  const [loader, setLoader] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!orderStatus) return;

    const ok = await dispatch(
      updateOrderStatusFromDashboard(
        selectedItem.orderId,
        orderStatus,
        toast,
        setLoader,
        isAdmin,
        refreshQuery,
      ),
    );

    if (ok) setOpen(false);
  };

  return (
    <form className="space-y-5 py-4" onSubmit={submit}>
      <div>
        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
          Order #{selectedItem?.orderId || "—"}
        </label>
        <p className="text-[12.5px] text-muted">
          {selectedItem?.email} · Rs.{" "}
          {new Intl.NumberFormat("en-PK").format(
            Number(selectedItem?.totalAmount || 0),
          )}
        </p>
      </div>

      <div>
        <label
          htmlFor="order-status"
          className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted"
        >
          Order status
        </label>
        <select
          id="order-status"
          value={orderStatus}
          onChange={(event) => setOrderStatus(event.target.value)}
          className={selectClass}
        >
          {ORDER_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className={btnSecondary}
        >
          Cancel
        </button>
        <button type="submit" disabled={loader} className={btnPrimary}>
          {loader ? "Updating..." : "Update status"}
        </button>
      </div>
    </form>
  );
};

export default UpdateOrderForm;
