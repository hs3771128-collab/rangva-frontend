import React, { useMemo, useState } from "react";
import {
  FaBoxOpen,
  FaDownload,
  FaLayerGroup,
  FaShoppingCart,
  FaWallet,
} from "react-icons/fa";
import useAdminOverview from "../../../hooks/useAdminOverview";
import {
  averageOrderValue,
  bestSellers,
  buildDailySeries,
  formatDate,
  revenueByCategory,
  statusSummary,
  toNumber,
  unitsSold,
} from "../../../utils/adminMetrics";
import { formatPrice } from "../../../utils/formatPrice";
import PageHeader from "../ui/PageHeader";
import StatCard from "../ui/StatCard";
import StatusBadge from "../ui/StatusBadge";
import InlineError from "../ui/InlineError";
import EmptyState from "../ui/EmptyState";
import AdminTable from "../ui/AdminTable";
import SalesChart from "../dashboard/SalesChart";
import { btnSecondary } from "../ui/styles";

const downloadCsv = (rows) => {
  const header = ["Order ID", "Date", "Customer", "Status", "Items", "Total (PKR)"];
  const lines = rows.map((order) =>
    [
      order.orderId,
      String(order.orderDate || "").slice(0, 10),
      order.email,
      order.orderStatus,
      order.orderItems?.length || 0,
      toNumber(order.totalAmount),
    ]
      .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
      .join(","),
  );

  const blob = new Blob([[header.join(","), ...lines].join("\n")], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `rangva-orders-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
};

const Panel = ({ title, description, children, action }) => (
  <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(28,26,23,0.04)]">
    <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
      <div>
        <h2 className="font-display text-[19px] leading-none text-ink">{title}</h2>
        {description && (
          <p className="mt-1 text-[11.5px] text-muted">{description}</p>
        )}
      </div>
      {action}
    </div>
    {children}
  </section>
);

const Reports = () => {
  const { loading, error, analytics, orders, reload } = useAdminOverview({
    includeProducts: false,
  });
  const [range, setRange] = useState(30);

  const series = useMemo(() => buildDailySeries(orders, range), [orders, range]);
  const categories = useMemo(() => revenueByCategory(orders), [orders]);
  const statuses = useMemo(() => statusSummary(orders), [orders]);
  const topProducts = useMemo(() => bestSellers(orders, 8), [orders]);
  const recent = useMemo(
    () =>
      [...orders].sort((a, b) =>
        String(b.orderDate).localeCompare(String(a.orderDate)),
      ),
    [orders],
  );

  const revenue = toNumber(analytics?.totalRevenue);
  const orderCount = toNumber(analytics?.totalOrders);

  const productColumns = [
    {
      key: "name",
      header: "Product",
      primary: true,
      render: (row) => (
        <span className="font-medium text-ink">{row.name}</span>
      ),
    },
    { key: "category", header: "Category", render: (row) => row.category || "—" },
    {
      key: "quantity",
      header: "Units",
      align: "right",
      render: (row) => row.quantity,
    },
    {
      key: "revenue",
      header: "Revenue",
      align: "right",
      render: (row) => formatPrice(row.revenue),
    },
  ];

  const statusColumns = [
    { key: "status", header: "Status", primary: true, render: (row) => <StatusBadge status={row.status} /> },
    { key: "count", header: "Orders", align: "right", render: (row) => row.count },
    {
      key: "share",
      header: "Share",
      align: "right",
      render: (row) =>
        `${Math.round((row.count / Math.max(orders.length, 1)) * 100)}%`,
    },
  ];

  const orderColumns = [
    {
      key: "orderId",
      header: "Order",
      primary: true,
      render: (row) => (
        <span className="font-semibold text-ink">#{row.orderId}</span>
      ),
    },
    { key: "orderDate", header: "Date", render: (row) => formatDate(row.orderDate) },
    { key: "email", header: "Customer", render: (row) => row.email },
    {
      key: "orderStatus",
      header: "Status",
      render: (row) => <StatusBadge status={row.orderStatus} />,
    },
    {
      key: "totalAmount",
      header: "Total",
      align: "right",
      render: (row) => formatPrice(row.totalAmount),
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Insights"
        title="Reports"
        description={
          loading
            ? "Order data load ho raha hai…"
            : `Latest ${orders.length} orders se derive kiye gaye real numbers. Kuch bhi fabricate nahi.`
        }
      >
        <button
          type="button"
          onClick={() => downloadCsv(recent)}
          disabled={loading || orders.length === 0}
          className={btnSecondary}
        >
          <FaDownload size={11} /> Export CSV
        </button>
      </PageHeader>

      {error ? (
        <InlineError message={error} onRetry={reload} />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Total revenue"
              value={loading ? "—" : formatPrice(revenue)}
              hint="All-time (PKR)"
              Icon={FaWallet}
              tone="gold"
            />
            <StatCard
              label="Orders"
              value={loading ? "—" : orderCount}
              hint="All-time count"
              Icon={FaShoppingCart}
              tone="terra"
            />
            <StatCard
              label="Units sold"
              value={loading ? "—" : unitsSold(orders)}
              hint={`From latest ${orders.length} orders`}
              Icon={FaBoxOpen}
              tone="sage"
            />
            <StatCard
              label="Avg. order value"
              value={loading ? "—" : formatPrice(averageOrderValue(orders))}
              hint={`Latest ${orders.length} orders`}
              Icon={FaLayerGroup}
            />
          </div>

          <Panel
            title="Revenue trend"
            description="Daily totals from order dates"
            action={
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
            }
          >
            <div className="px-4 pb-4 pt-2 sm:px-5">
              {loading ? (
                <div className="h-[300px] animate-pulse rounded-xl bg-sand/60" />
              ) : (
                <SalesChart series={series} days={range} />
              )}
            </div>
          </Panel>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Panel title="Revenue by category" description="Order items se">
              {loading ? (
                <div className="space-y-4 p-5">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <div key={index} className="h-10 animate-pulse rounded-lg bg-sand/60" />
                  ))}
                </div>
              ) : categories.length === 0 ? (
                <div className="p-5">
                  <EmptyState
                    Icon={FaLayerGroup}
                    title="Category data nahi"
                    description="Orders me category-wise items na hone par yeh khali rahega."
                  />
                </div>
              ) : (
                <div className="space-y-4 p-5">
                  {categories.map((row) => (
                    <div key={row.name}>
                      <div className="mb-1.5 flex items-center justify-between gap-3 text-[12.5px]">
                        <span className="truncate font-medium text-ink">
                          {row.name}
                        </span>
                        <span className="shrink-0 text-muted">
                          {formatPrice(row.revenue)}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-sand">
                        <div
                          className="h-full rounded-full bg-terra"
                          style={{ width: `${Math.max(5, row.share)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Panel>

            <Panel title="Order status" description="Sample ke andar">
              <AdminTable
                columns={statusColumns}
                rows={statuses.map((row) => ({ ...row, id: row.status }))}
                loading={loading}
                empty={
                  <div className="p-5">
                    <EmptyState
                      Icon={FaShoppingCart}
                      title="Koi order nahi"
                      description="Status breakdown ke liye orders chahiye."
                    />
                  </div>
                }
              />
            </Panel>
          </div>

          <Panel title="Top products" description="Units sold ke hisaab se">
            <AdminTable
              columns={productColumns}
              rows={topProducts}
              loading={loading}
              empty={
                <div className="p-5">
                  <EmptyState
                    Icon={FaBoxOpen}
                    title="Product sales nahi"
                    description="Order items na hone tak yeh report khali rahegi."
                  />
                </div>
              }
            />
          </Panel>

          <Panel title="Order ledger" description={`Latest ${orders.length} orders`}>
            <AdminTable
              columns={orderColumns}
              rows={recent}
              keyField="orderId"
              loading={loading}
              empty={
                <div className="p-5">
                  <EmptyState
                    Icon={FaShoppingCart}
                    title="Abhi koi order nahi"
                    description="Order aate hi ledger update ho jayega."
                  />
                </div>
              }
            />
          </Panel>
        </div>
      )}
    </div>
  );
};

export default Reports;
