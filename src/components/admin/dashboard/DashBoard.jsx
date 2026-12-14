import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  FaArrowRight,
  FaBoxOpen,
  FaClock,
  FaExclamationTriangle,
  FaRedoAlt,
  FaShoppingBag,
  FaShoppingCart,
  FaStore,
  FaUsers,
  FaWallet,
} from "react-icons/fa";
import useAdminOverview from "../../../hooks/useAdminOverview";
import {
  bestSellers,
  buildDailySeries,
  formatDate,
  lowStockProducts,
  recentOrders,
  statusSummary,
  toNumber,
} from "../../../utils/adminMetrics";
import { formatPrice } from "../../../utils/formatPrice";
import { imageUrl } from "../../../utils";
import PageHeader from "../ui/PageHeader";
import StatCard from "../ui/StatCard";
import StatusBadge from "../ui/StatusBadge";
import EmptyState from "../ui/EmptyState";
import InlineError from "../ui/InlineError";
import SalesChart from "./SalesChart";

const PANEL = "rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(28,26,23,0.04)]";
const PANEL_HEAD = "flex items-center justify-between gap-3 border-b border-line px-5 py-4";

const SkeletonBlock = ({ className = "" }) => (
  <div className={`animate-pulse rounded-2xl bg-sand/70 ${className}`} />
);

const DashboardSkeleton = () => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <SkeletonBlock key={index} className="h-[124px]" />
      ))}
    </div>
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      <SkeletonBlock className="h-[360px] xl:col-span-2" />
      <SkeletonBlock className="h-[360px]" />
    </div>
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <SkeletonBlock className="h-[300px]" />
      <SkeletonBlock className="h-[300px]" />
    </div>
  </div>
);

const DashBoard = () => {
  const { user } = useSelector((state) => state.auth);
  const { loading, error, analytics, orders, products, reload } =
    useAdminOverview();
  const [range, setRange] = useState(30);

  const series = useMemo(() => buildDailySeries(orders, range), [orders, range]);
  const statuses = useMemo(() => statusSummary(orders), [orders]);
  const pending = useMemo(
    () =>
      orders.filter((order) =>
        String(order.orderStatus || "")
          .toLowerCase()
          .includes("pending"),
      ).length,
    [orders],
  );
  const topProducts = useMemo(() => bestSellers(orders, 5), [orders]);
  const lowStock = useMemo(() => lowStockProducts(products, 20), [products]);
  const latest = useMemo(() => recentOrders(orders, 5), [orders]);

  const productCount = toNumber(analytics?.productCount);
  const orderCount = toNumber(analytics?.totalOrders);
  const revenue = toNumber(analytics?.totalRevenue);
  const aov = toNumber(analytics?.averageOrderValue) || (orderCount > 0 ? revenue / orderCount : 0);
  const customerCount = toNumber(analytics?.customerCount);
  const sellerCount = toNumber(analytics?.sellerCount);
  const pendingOrders = toNumber(analytics?.pendingOrders);
  const lowStockCount = toNumber(analytics?.lowStockProducts);
  const maxStatus = statuses.reduce(
    (max, item) => Math.max(max, item.count),
    1,
  );

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title={`Welcome back, ${user?.username || "Admin"}`}
        description="Store ki asli performance — orders, revenue aur inventory, sab seedha backend se."
      >
        <button
          type="button"
          onClick={reload}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-white px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink"
        >
          <FaRedoAlt size={11} /> Refresh
        </button>
        <Link
          to="/admin/reports"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-terra"
        >
          Reports <FaArrowRight size={10} />
        </Link>
      </PageHeader>

      {loading ? (
        <DashboardSkeleton />
      ) : error ? (
        <InlineError message={error} onRetry={reload} />
      ) : (
        <div className="space-y-6">
          {/* Stat cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total products"
              value={productCount}
              hint="Catalogue me active products"
              Icon={FaBoxOpen}
              tone="sage"
            />
            <StatCard
              label="Total orders"
              value={orderCount}
              hint={`${pending} pending in latest ${orders.length} orders`}
              Icon={FaShoppingCart}
              tone="terra"
            />
            <StatCard
              label="Total revenue"
              value={formatPrice(revenue)}
              hint="All-time order value (PKR)"
              Icon={FaWallet}
              tone="gold"
            />
            <StatCard
              label="Avg. order value"
              value={formatPrice(aov)}
              hint="Revenue ÷ orders (PKR)"
              Icon={FaShoppingBag}
            />
          </div>

          {/* Platform people + operations */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Customers"
              value={customerCount}
              hint="Registered customer accounts"
              Icon={FaUsers}
              tone="sage"
            />
            <StatCard
              label="Sellers"
              value={sellerCount}
              hint="Active seller accounts"
              Icon={FaStore}
              tone="terra"
            />
            <StatCard
              label="Pending orders"
              value={pendingOrders}
              hint="Placed → packed, still to fulfil"
              Icon={FaClock}
              tone="gold"
            />
            <StatCard
              label="Low stock"
              value={lowStockCount}
              hint="20 ya us se kam stock wale products"
              Icon={FaExclamationTriangle}
              tone="danger"
            />
          </div>

          {/* Chart + status */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <section className={`${PANEL} xl:col-span-2`}>
              <div className={PANEL_HEAD}>
                <div>
                  <h2 className="font-display text-[19px] leading-none text-ink">
                    Sales overview
                  </h2>
                  <p className="mt-1 text-[11.5px] text-muted">
                    Orders ke totalAmount se daily revenue
                  </p>
                </div>
                <div className="flex items-center gap-1 rounded-lg border border-line p-0.5">
                  {[14, 30].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setRange(value)}
                      className={`rounded-md px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                        range === value
                          ? "bg-ink text-white"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {value}d
                    </button>
                  ))}
                </div>
              </div>
              <div className="px-4 pb-4 pt-2 sm:px-5">
                <SalesChart series={series} days={range} />
              </div>
            </section>

            <section className={PANEL}>
              <div className={PANEL_HEAD}>
                <div>
                  <h2 className="font-display text-[19px] leading-none text-ink">
                    Order status
                  </h2>
                  <p className="mt-1 text-[11.5px] text-muted">
                    Latest {orders.length} orders
                  </p>
                </div>
                <Link
                  to="/admin/orders"
                  className="text-[11px] font-semibold uppercase tracking-[0.08em] text-terra hover:text-terra-dark"
                >
                  All
                </Link>
              </div>

              <div className="space-y-4 p-5">
                {statuses.length === 0 ? (
                  <p className="py-6 text-center text-[12px] text-muted">
                    Koi order status nahi mila.
                  </p>
                ) : (
                  statuses.map((item) => (
                    <div key={item.status}>
                      <div className="mb-1.5 flex items-center justify-between gap-3">
                        <StatusBadge status={item.status} />
                        <span className="text-[12px] font-semibold text-ink">
                          {item.count}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-sand">
                        <div
                          className="h-full rounded-full bg-terra"
                          style={{
                            width: `${Math.max(
                              6,
                              Math.round((item.count / maxStatus) * 100),
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>

          {/* Recent orders + best sellers */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className={PANEL}>
              <div className={PANEL_HEAD}>
                <h2 className="font-display text-[19px] leading-none text-ink">
                  Recent orders
                </h2>
                <Link
                  to="/admin/orders"
                  className="text-[11px] font-semibold uppercase tracking-[0.08em] text-terra hover:text-terra-dark"
                >
                  View all
                </Link>
              </div>

              {latest.length === 0 ? (
                <div className="p-5">
                  <EmptyState
                    Icon={FaShoppingCart}
                    title="Abhi koi order nahi"
                    description="Naya order aate hi yahan dikhega."
                  />
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {latest.map((order) => (
                    <li
                      key={order.orderId}
                      className="flex items-center justify-between gap-4 px-5 py-3.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-ink">
                          #{order.orderId} · {order.email}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {formatDate(order.orderDate)} ·{" "}
                          {order.orderItems?.length || 0} item
                          {(order.orderItems?.length || 0) === 1 ? "" : "s"}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="text-[12.5px] font-semibold text-ink">
                          {formatPrice(order.totalAmount)}
                        </span>
                        <StatusBadge status={order.orderStatus} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={PANEL}>
              <div className={PANEL_HEAD}>
                <h2 className="font-display text-[19px] leading-none text-ink">
                  Best selling
                </h2>
                <Link
                  to="/admin/products"
                  className="text-[11px] font-semibold uppercase tracking-[0.08em] text-terra hover:text-terra-dark"
                >
                  Products
                </Link>
              </div>

              {topProducts.length === 0 ? (
                <div className="p-5">
                  <EmptyState
                    Icon={FaBoxOpen}
                    title="Sales data nahi"
                    description="Jab orders aayenge, top products yahan nazar aayenge."
                  />
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {topProducts.map((product, index) => (
                    <li
                      key={product.id}
                      className="flex items-center gap-3 px-5 py-3.5"
                    >
                      <span className="w-4 shrink-0 text-center text-[11px] font-semibold text-muted">
                        {index + 1}
                      </span>
                      <span className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-line bg-sand">
                        {product.image ? (
                          <img
                            src={imageUrl(product.image)}
                            alt=""
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12.5px] font-semibold text-ink">
                          {product.name}
                        </p>
                        <p className="truncate text-[11px] text-muted">
                          {product.category || "Uncategorised"} ·{" "}
                          {product.quantity} sold
                        </p>
                      </div>
                      <span className="shrink-0 text-[12px] font-semibold text-ink">
                        {formatPrice(product.revenue)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          {/* Low stock */}
          <section className={PANEL}>
            <div className={PANEL_HEAD}>
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#fdf3dc] text-[#9a7a18]">
                  <FaExclamationTriangle size={12} />
                </span>
                <div>
                  <h2 className="font-display text-[19px] leading-none text-ink">
                    Low stock alerts
                  </h2>
                  <p className="mt-1 text-[11.5px] text-muted">
                    20 ya us se kam quantity wale products
                  </p>
                </div>
              </div>
              <Link
                to="/admin/products"
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-terra hover:text-terra-dark"
              >
                Manage
              </Link>
            </div>

            {lowStock.length === 0 ? (
              <div className="px-5 py-8 text-center text-[12.5px] text-muted">
                Sab products ka stock theek hai.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {lowStock.slice(0, 6).map((product) => (
                  <div
                    key={product.productId ?? product.id}
                    className="flex items-center gap-3 border-b border-line px-5 py-3.5 last:border-b-0"
                  >
                    <span className="h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-line bg-sand">
                      {product.image ? (
                        <img
                          src={imageUrl(product.image)}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-semibold text-ink">
                        {product.productName}
                      </p>
                      <p className="truncate text-[11px] text-muted">
                        {product.categoryName || "Uncategorised"}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${
                        toNumber(product.quantity) === 0
                          ? "border-[#f3cdc8] bg-[#fbe6e4] text-[#9c3126]"
                          : "border-[#f2e0b3] bg-[#fdf3dc] text-[#8a6410]"
                      }`}
                    >
                      {toNumber(product.quantity)} left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};

export default DashBoard;
