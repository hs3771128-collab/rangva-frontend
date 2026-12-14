/**
 * Pure helpers that turn the existing order/product API payloads into the
 * numbers shown on the dashboard and reports screens.
 */

export const toNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

const dayKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/** Last `days` calendar days, oldest first, with revenue per day. */
export const buildDailySeries = (orders = [], days = 30) => {
  const buckets = new Map();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(date.getDate() - offset);
    buckets.set(dayKey(date), {
      key: dayKey(date),
      label: date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
      }),
      value: 0,
      orders: 0,
    });
  }

  orders.forEach((order) => {
    const raw = order?.orderDate;
    if (!raw) return;
    const key = String(raw).slice(0, 10);
    const bucket = buckets.get(key);
    if (!bucket) return;
    bucket.value += toNumber(order.totalAmount);
    bucket.orders += 1;
  });

  return [...buckets.values()];
};

export const totalRevenue = (orders = []) =>
  orders.reduce((sum, order) => sum + toNumber(order.totalAmount), 0);

export const unitsSold = (orders = []) =>
  orders.reduce(
    (sum, order) =>
      sum +
      (order.orderItems || []).reduce(
        (itemSum, item) => itemSum + toNumber(item.quantity),
        0,
      ),
    0,
  );

export const averageOrderValue = (orders = []) =>
  orders.length === 0 ? 0 : totalRevenue(orders) / orders.length;

export const statusSummary = (orders = []) => {
  const counts = new Map();
  orders.forEach((order) => {
    const status = order.orderStatus || "Unknown";
    counts.set(status, (counts.get(status) || 0) + 1);
  });

  return [...counts.entries()]
    .map(([status, count]) => ({ status, count }))
    .sort((a, b) => b.count - a.count);
};

export const bestSellers = (orders = [], limit = 5) => {
  const products = new Map();

  orders.forEach((order) => {
    (order.orderItems || []).forEach((item) => {
      const product = item.product || {};
      const id = product.productId ?? item.orderItemId ?? item.productName;
      const current = products.get(id) || {
        id,
        name: product.productName || "Product",
        image: product.image,
        category: product.categoryName,
        quantity: 0,
        revenue: 0,
      };

      current.quantity += toNumber(item.quantity);
      current.revenue +=
        toNumber(item.orderedProductPrice) * toNumber(item.quantity);
      products.set(id, current);
    });
  });

  return [...products.values()]
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, limit);
};

export const revenueByCategory = (orders = []) => {
  const categories = new Map();

  orders.forEach((order) => {
    (order.orderItems || []).forEach((item) => {
      const product = item.product || {};
      const name = product.categoryName || "Uncategorised";
      const revenue =
        toNumber(item.orderedProductPrice) * toNumber(item.quantity);
      categories.set(name, (categories.get(name) || 0) + revenue);
    });
  });

  const rows = [...categories.entries()]
    .map(([name, revenue]) => ({ name, revenue }))
    .sort((a, b) => b.revenue - a.revenue);

  const max = rows.length > 0 ? rows[0].revenue : 0;
  return rows.map((row) => ({
    ...row,
    share: max > 0 ? Math.round((row.revenue / max) * 100) : 0,
  }));
};

export const lowStockProducts = (products = [], threshold = 10) =>
  products
    .filter((product) => toNumber(product.quantity) <= threshold)
    .sort((a, b) => toNumber(a.quantity) - toNumber(b.quantity));

export const recentOrders = (orders = [], limit = 5) =>
  [...orders]
    .sort((a, b) => String(b.orderDate).localeCompare(String(a.orderDate)))
    .slice(0, limit);

/** "2026-11-18" -> "18 Nov 2026" */
export const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};
