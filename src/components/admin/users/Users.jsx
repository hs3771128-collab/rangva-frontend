import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FaCheck,
  FaEye,
  FaRedoAlt,
  FaSearch,
  FaShieldAlt,
  FaTimes,
  FaTrash,
  FaUserSlash,
  FaUsers,
} from "react-icons/fa";
import api from "../../../api/api";
import { formatDate } from "../../../utils/adminMetrics";
import { formatPrice } from "../../../utils/formatPrice";
import { btnIcon, btnPrimary, btnSecondary, inputClass, selectClass } from "../ui/styles";
import PageHeader from "../ui/PageHeader";
import AdminTable from "../ui/AdminTable";
import Pagination from "../ui/Pagination";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import StatusBadge from "../ui/StatusBadge";
import Modal from "../../shared/Modal";
import { isSuperAdmin } from "../../../utils";

const PAGE_SIZE = 12;
const ROLE_OPTIONS = ["ROLE_USER", "ROLE_SELLER", "ROLE_ADMIN"];

const roleLabel = (role) =>
  String(role).replace("ROLE_", "").replace(/_/g, " ");

const messageFrom = (error) =>
  error?.response?.data?.message ||
  error?.response?.data?.description ||
  "Request fail ho gayi";

const Users = () => {
  const { user } = useSelector((state) => state.auth);
  const canManage = isSuperAdmin(user);

  const [rows, setRows] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [query, setQuery] = useState("");
  const [appliedQuery, setAppliedQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");

  const [editing, setEditing] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [ordersUser, setOrdersUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [deleteUser, setDeleteUser] = useState(null);
  const [busy, setBusy] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        pageNumber: String(page),
        pageSize: String(PAGE_SIZE),
        sortBy: "userId",
        sortOrder: "asc",
      });
      if (appliedQuery) params.set("q", appliedQuery);
      if (roleFilter) params.set("role", roleFilter);

      const { data } = await api.get(`/admin/users?${params.toString()}`);
      setRows(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (err) {
      setError(messageFrom(err));
    } finally {
      setLoading(false);
    }
  }, [page, appliedQuery, roleFilter]);

  useEffect(() => {
    load();
  }, [load, refreshKey]);

  const reload = () => setRefreshKey((key) => key + 1);

  const submitSearch = (event) => {
    event.preventDefault();
    setPage(0);
    setAppliedQuery(query.trim());
  };

  const openRoles = (row) => {
    setEditing(row);
    setSelectedRoles(row.roles.filter((role) => ROLE_OPTIONS.includes(role)));
  };

  const toggleRole = (role) => {
    setSelectedRoles((current) =>
      current.includes(role)
        ? current.filter((item) => item !== role)
        : [...current, role],
    );
  };

  const saveRoles = async () => {
    if (selectedRoles.length === 0) {
      toast.error("Kam az kam ek role select karein");
      return;
    }
    setBusy(true);
    try {
      await api.put(`/admin/users/${editing.userId}/roles`, { roles: selectedRoles });
      toast.success("Roles update ho gaye");
      setEditing(null);
      reload();
    } catch (err) {
      toast.error(messageFrom(err));
    } finally {
      setBusy(false);
    }
  };

  const toggleStatus = async (row) => {
    setBusy(true);
    try {
      await api.put(`/admin/users/${row.userId}/status`, { enabled: !row.enabled });
      toast.success(row.enabled ? "Account suspend ho gaya" : "Account activate ho gaya");
      reload();
    } catch (err) {
      toast.error(messageFrom(err));
    } finally {
      setBusy(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteUser) return;
    setBusy(true);
    try {
      await api.delete(`/admin/users/${deleteUser.userId}`);
      toast.success("User delete ho gaya");
      setDeleteUser(null);
      reload();
    } catch (err) {
      toast.error(messageFrom(err));
    } finally {
      setBusy(false);
    }
  };

  const viewOrders = async (row) => {
    setOrdersUser(row);
    setOrders([]);
    setOrdersLoading(true);
    try {
      const { data } = await api.get(
        `/admin/users/${row.userId}/orders?pageNumber=0&pageSize=20`,
      );
      setOrders(data.content || []);
    } catch (err) {
      toast.error(messageFrom(err));
    } finally {
      setOrdersLoading(false);
    }
  };

  const columns = useMemo(
    () => [
      {
        key: "username",
        header: "User",
        primary: true,
        render: (row) => (
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-semibold uppercase text-white">
              {(row.username || "U").slice(0, 1)}
            </span>
            <div className="min-w-0">
              <p className="truncate font-medium text-ink">
                {row.username}
                {row.superAdmin && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-[#f8f1d9] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.06em] text-[#8a6410]">
                    <FaShieldAlt size={7} /> Owner
                  </span>
                )}
              </p>
              <p className="truncate text-[11px] text-muted">#{row.userId}</p>
            </div>
          </div>
        ),
      },
      {
        key: "email",
        header: "Email",
        render: (row) => (
          <span className="block max-w-[220px] truncate">{row.email}</span>
        ),
      },
      {
        key: "roles",
        header: "Roles",
        render: (row) => (
          <div className="flex flex-wrap gap-1">
            {row.roles.map((role) => (
              <span
                key={role}
                className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.04em] ${
                  role === "ROLE_SUPER_ADMIN"
                    ? "border-[#e8d9a8] bg-[#f8f1d9] text-[#8a6410]"
                    : "border-line bg-ivory text-muted"
                }`}
              >
                {roleLabel(role)}
              </span>
            ))}
          </div>
        ),
      },
      {
        key: "enabled",
        header: "Status",
        render: (row) => (
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold ${
              row.enabled
                ? "border-[#d5e2cd] bg-[#e9efe5] text-[#4d6647]"
                : "border-[#f3cdc8] bg-[#fbe6e4] text-[#9c3126]"
            }`}
          >
            {row.enabled ? <FaCheck size={8} /> : <FaTimes size={8} />}
            {row.enabled ? "Active" : "Suspended"}
          </span>
        ),
      },
      {
        key: "actions",
        header: "",
        align: "right",
        render: (row) => (
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => viewOrders(row)}
              className={btnIcon}
              title="Order history"
              aria-label={`Orders for ${row.username}`}
            >
              <FaEye size={11} />
            </button>
            {canManage && !row.superAdmin && (
              <>
                <button
                  type="button"
                  onClick={() => openRoles(row)}
                  className={btnIcon}
                  title="Edit roles"
                  aria-label={`Edit roles for ${row.username}`}
                >
                  <FaShieldAlt size={11} />
                </button>
                <button
                  type="button"
                  onClick={() => toggleStatus(row)}
                  disabled={busy || row.userId === user?.id}
                  className={btnIcon}
                  title={row.enabled ? "Suspend" : "Activate"}
                  aria-label={row.enabled ? "Suspend account" : "Activate account"}
                >
                  <FaUserSlash size={11} />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteUser(row)}
                  disabled={busy}
                  className={`${btnIcon} text-red-600 hover:border-red-300`}
                  title="Delete account"
                  aria-label={`Delete ${row.username}`}
                >
                  <FaTrash size={10} />
                </button>
              </>
            )}
          </div>
        ),
      },
    ],
    [busy, canManage, user?.id],
  );

  return (
    <div>
      <PageHeader
        eyebrow="People"
        title="Users"
        description="Customers, sellers aur admins ek hi directory me. Role changes aur suspension sirf Super Admin kar sakta hai."
      >
        <button type="button" onClick={reload} className={btnSecondary}>
          <FaRedoAlt size={11} /> Refresh
        </button>
      </PageHeader>

      <form
        onSubmit={submitSearch}
        className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <div className="relative flex-1">
          <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[11px] text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Username ya email search karein"
            className={`${inputClass} pl-8`}
          />
        </div>
        <select
          value={roleFilter}
          onChange={(event) => {
            setPage(0);
            setRoleFilter(event.target.value);
          }}
          className={`${selectClass} sm:w-48`}
        >
          <option value="">All roles</option>
          <option value="ROLE_USER">Customers</option>
          <option value="ROLE_SELLER">Sellers</option>
          <option value="ROLE_ADMIN">Admins</option>
          <option value="ROLE_SUPER_ADMIN">Super Admin</option>
        </select>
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
          keyField="userId"
          loading={loading && rows.length === 0}
          empty={
            <EmptyState
              Icon={FaUsers}
              title="Koi user nahi mila"
              description="Search ya role filter badal kar dekhein."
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

      {/* Role editor */}
      <Modal
        open={Boolean(editing)}
        setOpen={() => setEditing(null)}
        title={`Roles — ${editing?.username || ""}`}
      >
        <div className="space-y-5 py-4">
          <p className="text-[12.5px] leading-6 text-muted">
            SUPER_ADMIN role migration se aata hai aur yahan se assign nahi hota.
            Customer, Seller aur Admin permissions select karein.
          </p>
          <div className="space-y-2">
            {ROLE_OPTIONS.map((role) => (
              <label
                key={role}
                className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3 text-[13px] text-ink hover:border-ink"
              >
                <input
                  type="checkbox"
                  checked={selectedRoles.includes(role)}
                  onChange={() => toggleRole(role)}
                  className="h-4 w-4 accent-[#1c1a17]"
                />
                {roleLabel(role)}
              </label>
            ))}
            <div className="flex items-center gap-3 rounded-xl border border-dashed border-line bg-[#fdfbf8] px-4 py-3 text-[12px] text-muted">
              <FaShieldAlt size={11} /> Super Admin (protected)
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
            <button type="button" onClick={() => setEditing(null)} className={btnSecondary}>
              Cancel
            </button>
            <button type="button" onClick={saveRoles} disabled={busy} className={btnPrimary}>
              {busy ? "Saving…" : "Save roles"}
            </button>
          </div>
        </div>
      </Modal>

      {/* Order history */}
      <Modal
        open={Boolean(ordersUser)}
        setOpen={() => setOrdersUser(null)}
        title={`Orders — ${ordersUser?.username || ""}`}
      >
        <div className="py-4">
          {ordersLoading ? (
            <p className="text-[12.5px] text-muted">Loading…</p>
          ) : orders.length === 0 ? (
            <p className="text-[12.5px] text-muted">Is customer ka koi order nahi.</p>
          ) : (
            <ul className="divide-y divide-line rounded-xl border border-line">
              {orders.map((order) => (
                <li key={order.orderId} className="flex items-center justify-between gap-3 p-3">
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-ink">
                      #{order.orderId} · {formatPrice(order.totalAmount)}
                    </p>
                    <p className="text-[11px] text-muted">
                      {formatDate(order.orderDate)} · {order.orderItems?.length || 0} items
                    </p>
                  </div>
                  <StatusBadge status={order.orderStatus} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={Boolean(deleteUser)}
        setOpen={() => setDeleteUser(null)}
        title="Delete account"
      >
        <div className="space-y-5 py-4">
          <p className="text-[13px] leading-6 text-ink">
            <strong>{deleteUser?.username}</strong> ka account permanently delete
            ho jayega. Yeh action wapas nahi hota.
          </p>
          <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
            <button type="button" onClick={() => setDeleteUser(null)} className={btnSecondary}>
              Cancel
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              disabled={busy}
              className={btnPrimary}
            >
              {busy ? "Deleting…" : "Delete user"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Users;
