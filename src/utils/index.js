import {
  FaBoxOpen,
  FaChartBar,
  FaCog,
  FaCreditCard,
  FaHistory,
  FaHome,
  FaShoppingCart,
  FaStar,
  FaStore,
  FaThList,
  FaUsers,
} from "react-icons/fa";

/** Platform owner role. It inherits every lower role on the backend. */
export const SUPER_ADMIN_ROLE = "ROLE_SUPER_ADMIN";

export const hasRole = (user, role) =>
  Boolean(user?.roles?.includes(role));

/** True for both ROLE_ADMIN and ROLE_SUPER_ADMIN. */
export const hasAdminAccess = (user) =>
  hasRole(user, "ROLE_ADMIN") || hasRole(user, SUPER_ADMIN_ROLE);

export const isSuperAdmin = (user) => hasRole(user, SUPER_ADMIN_ROLE);

/**
 * Admin APIs should be used in the administration console only. A Super Admin
 * who switches to /seller must stay on the seller endpoints, exactly like a
 * normal seller, so the operating modes remain separate.
 */
export const isAdminConsole = (user, pathname = window.location.pathname) =>
  hasAdminAccess(user) && !String(pathname).startsWith("/seller");

// An empty value means "same origin": the API is served under /api on the
// same host (useful when the storefront and API share one domain).
const API = import.meta.env.VITE_BACK_END_URL ?? "http://localhost:8080";

/**
 * The public product API returns bare file names while the admin API returns
 * absolute URLs. Accept both so <img> tags never end up with a double prefix.
 */
export const imageUrl = (fileName) => {
  if (!fileName) return "";
  const value = String(fileName);
  if (/^(https?:)?\/\//i.test(value) || value.startsWith("data:")) {
    return value;
  }
  return `${API}/images/${value}`;
};

/** Three promo tiles shown under the hero on the home page. */
export const bannerLists = [
  {
    id: 1,
    image: imageUrl("u_1490481651871-ab68de25d43d.jpg"),
    title: "The fashion edit",
    subtitle: "Everyday essentials",
    description: "Kurtas, denim and footwear built for Pakistani weather",
    cta: "Shop clothing",
    link: "/products?department=FASHION",
  },
  {
    id: 2,
    image: imageUrl("u_1598440947619-2c35fc9aa908.jpg"),
    title: "Glow week",
    subtitle: "Skin & makeup",
    description: "Up to 40% off skincare, makeup and fragrance",
    cta: "Shop beauty",
    link: "/products?department=BEAUTY",
  },
];

/** Department tiles used across the storefront. */
export const departments = [
  { key: "all", label: "All" },
  { key: "FASHION", label: "Fashion" },
  { key: "BEAUTY", label: "Beauty" },
];

/** Provinces / territories used by the address form. */
export const provinces = [
  "Punjab",
  "Sindh",
  "Khyber Pakhtunkhwa",
  "Balochistan",
  "Islamabad Capital Territory",
  "Gilgit-Baltistan",
  "Azad Jammu & Kashmir",
];

/** Main delivery cities, with more accepted through the "Other" option. */
export const cities = [
  "Karachi",
  "Lahore",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Sialkot",
  "Gujranwala",
  "Hyderabad",
  "Bahawalpur",
  "Sargodha",
  "Abbottabad",
  "Sukkur",
  "Mardan",
];

/** Payment methods supported by the Pakistani checkout. */
export const paymentMethods = [
  {
    value: "CASH_ON_DELIVERY",
    label: "Cash on Delivery",
    description: "Pay the rider when your parcel arrives. No advance needed.",
  },
  {
    value: "JAZZCASH",
    label: "JazzCash",
    description: "Pay with your JazzCash mobile account on the secure JazzCash page.",
    gateway: "jazzcash",
  },
  {
    value: "EASYPAISA",
    label: "Easypaisa",
    description: "Pay with your Easypaisa mobile account on the secure Easypaisa page.",
    gateway: "easypaisa",
  },
  {
    value: "SAFEPAY",
    label: "Debit / Credit Card",
    description: "Visa, Mastercard & PayPak via Safepay's secure checkout — 3-D Secure supported.",
    gateway: "safepay",
  },
  {
    value: "BANK_TRANSFER",
    label: "Bank Transfer",
    description: "Transfer to our account and share the receipt — order ships after verification.",
  },
];

export const sizeFilters = ["XS", "S", "M", "L", "XL", "XXL"];

export const priceBands = [
  { label: "Under Rs. 2,000", min: 0, max: 2000 },
  { label: "Rs. 2,000 – 5,000", min: 2000, max: 5000 },
  { label: "Rs. 5,000 – 10,000", min: 5000, max: 10000 },
  { label: "Above Rs. 10,000", min: 10000, max: 999999 },
];

/**
 * Admin console navigation. `group` is used by the sidebar to keep the
 * console tidy as it grows. `exact` marks the only route that must not match
 * its children (otherwise /admin would highlight for every page).
 * `superAdminOnly` items (accounts, finance, audit) never render for a plain
 * ADMIN — their backend endpoints reject ADMIN too.
 */
export const adminNavigation = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: FaHome,
    group: "Overview",
    exact: true,
  },
  {
    name: "Reports",
    href: "/admin/reports",
    icon: FaChartBar,
    group: "Overview",
  },
  {
    name: "Orders",
    href: "/admin/orders",
    icon: FaShoppingCart,
    group: "Sales",
  },
  {
    name: "Payments",
    href: "/admin/payments",
    icon: FaCreditCard,
    group: "Sales",
    superAdminOnly: true,
  },
  {
    name: "Sellers",
    href: "/admin/sellers",
    icon: FaStore,
    group: "Sales",
  },
  {
    name: "Users",
    href: "/admin/users",
    icon: FaUsers,
    group: "People",
    superAdminOnly: true,
  },
  {
    name: "Products",
    href: "/admin/products",
    icon: FaBoxOpen,
    group: "Catalog",
  },
  {
    name: "Categories",
    href: "/admin/categories",
    icon: FaThList,
    group: "Catalog",
  },
  {
    name: "Reviews",
    href: "/admin/reviews",
    icon: FaStar,
    group: "Catalog",
  },
  {
    name: "Audit log",
    href: "/admin/audit-logs",
    icon: FaHistory,
    group: "System",
    superAdminOnly: true,
  },
  {
    name: "Settings",
    href: "/admin/settings",
    icon: FaCog,
    group: "System",
  },
];

/** Admin menu visible to this user (Super Admin sees the protected modules). */
export const adminNavigationFor = (user) =>
  adminNavigation.filter((item) => !item.superAdminOnly || isSuperAdmin(user));

export const sellerNavigation = [
  {
    name: "Dashboard",
    href: "/seller",
    icon: FaHome,
    group: "Overview",
    exact: true,
  },
  {
    name: "My Products",
    href: "/seller/products",
    icon: FaBoxOpen,
    group: "Catalog",
  },
  {
    name: "Orders",
    href: "/seller/orders",
    icon: FaShoppingCart,
    group: "Sales",
  },
];
