import React, { useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaChevronLeft, FaChevronRight, FaSignOutAlt } from "react-icons/fa";
import {
  adminNavigationFor,
  sellerNavigation,
  hasAdminAccess,
  isSuperAdmin,
} from "../../../utils";
import { logOutUser } from "../../../store/actions";

const groupOrder = ["Overview", "Sales", "People", "Catalog", "System"];

const isActiveRoute = (item, pathname) => {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
};

const AdminSidebar = ({ collapsed = false, onToggle, onNavigate }) => {
  const pathname = useLocation().pathname;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  // The console shell is shared. Decide by the route, not only by role: a
  // Super Admin visiting /seller should see the seller menu, not the admin one.
  const onSellerRoute = pathname.startsWith("/seller");
  const isAdmin = hasAdminAccess(user) && !onSellerRoute;
  const navigation = isAdmin ? adminNavigationFor(user) : sellerNavigation;

  const groups = useMemo(() => {
    const map = new Map();
    navigation.forEach((item) => {
      const group = item.group || "Menu";
      if (!map.has(group)) map.set(group, []);
      map.get(group).push(item);
    });
    return [...map.entries()].sort(
      (a, b) => groupOrder.indexOf(a[0]) - groupOrder.indexOf(b[0]),
    );
  }, [navigation]);

  const handleSignOut = () => {
    dispatch(logOutUser(navigate));
  };

  return (
    <div className="flex h-full flex-col bg-ink text-white">
      {/* Brand */}
      <div
        className={`flex h-[72px] shrink-0 items-center gap-3 border-b border-white/10 px-4 ${
          collapsed ? "justify-center px-0" : ""
        }`}
      >
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-terra font-display text-[18px] text-white">
          R
        </span>
        {!collapsed && (
          <div className="min-w-0">
            <p className="font-display text-[17px] leading-none tracking-[0.16em] text-white">
              RANGVA
            </p>
            <p className="mt-1 text-[9.5px] uppercase tracking-[0.18em] text-white/45">
              {isAdmin
                ? isSuperAdmin(user)
                  ? "Super Admin console"
                  : "Admin console"
                : "Seller console"}
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5">
        {groups.map(([group, items]) => (
          <div key={group} className="mb-6 last:mb-0">
            {!collapsed && (
              <p className="mb-2 px-3 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-white/35">
                {group}
              </p>
            )}
            <ul className="space-y-1">
              {items.map((item) => {
                const active = isActiveRoute(item, pathname);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      onClick={onNavigate}
                      title={collapsed ? item.name : undefined}
                      className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[12.5px] font-medium transition-colors ${
                        collapsed ? "justify-center px-0" : ""
                      } ${
                        active
                          ? "bg-white/10 text-white"
                          : "text-white/60 hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center ${
                          active ? "text-terra" : "text-white/50 group-hover:text-white"
                        }`}
                      >
                        <Icon className="text-[14px]" />
                      </span>
                      {!collapsed && <span className="truncate">{item.name}</span>}
                      {!collapsed && active && (
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-terra" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer / account */}
      <div className="shrink-0 border-t border-white/10 p-3">
        <div
          className={`flex items-center gap-3 rounded-xl bg-white/5 p-2.5 ${
            collapsed ? "justify-center bg-transparent p-0" : ""
          }`}
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-terra/90 text-[12px] font-semibold uppercase text-white">
            {(user?.username || "A").slice(0, 1)}
          </span>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-white">
                {user?.username || "Admin"}
              </p>
              <p className="truncate text-[10px] text-white/45">
                {user?.email || "admin@rangva.pk"}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            title="Sign out"
            aria-label="Sign out"
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white/50 transition-colors hover:bg-white/10 hover:text-white ${
              collapsed ? "mt-2" : ""
            }`}
          >
            <FaSignOutAlt size={12} />
          </button>
        </div>

        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            className="mt-2 hidden w-full items-center justify-center gap-2 rounded-lg py-2 text-[10.5px] uppercase tracking-[0.12em] text-white/40 transition-colors hover:bg-white/5 hover:text-white lg:flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <FaChevronRight size={9} /> : <FaChevronLeft size={9} />}
            {!collapsed && "Collapse"}
          </button>
        )}
      </div>
    </div>
  );
};

export default AdminSidebar;
