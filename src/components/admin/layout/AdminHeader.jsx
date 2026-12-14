import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useDispatch, useSelector } from "react-redux";
import {
  FaBars,
  FaCog,
  FaExternalLinkAlt,
  FaSignOutAlt,
  FaStore,
  FaUserShield,
  FaUserTie,
} from "react-icons/fa";
import {
  adminNavigationFor,
  sellerNavigation,
  hasAdminAccess,
  isSuperAdmin,
} from "../../../utils";
import { logOutUser } from "../../../store/actions";

const itemClass =
  "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-ink data-focus:bg-ivory";

const AdminHeader = ({ onOpenSidebar }) => {
  const pathname = useLocation().pathname;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const onSellerRoute = pathname.startsWith("/seller");
  const isAdmin = hasAdminAccess(user) && !onSellerRoute;
  const superAdmin = isSuperAdmin(user);
  const navigation = isAdmin ? adminNavigationFor(user) : sellerNavigation;
  const heading = superAdmin && isAdmin ? "Super Admin" : isAdmin ? "Admin" : "Seller";

  const current =
    [...navigation]
      .sort((a, b) => b.href.length - a.href.length)
      .find((item) =>
        item.exact ? pathname === item.href : pathname.startsWith(item.href),
      ) || navigation[0];

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-[#f6f4f1]/90 backdrop-blur">
      <div className="flex h-[72px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink lg:hidden"
            aria-label="Open sidebar"
          >
            <FaBars size={15} />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
              <span>{heading}</span>
              <span className="text-line">/</span>
              <span className="truncate text-terra">{current?.name}</span>
            </div>
            <p className="truncate font-display text-[17px] leading-tight text-ink">
              {current?.name}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3">
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="hidden h-9 items-center gap-2 rounded-lg border border-line bg-white px-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-ink sm:inline-flex"
          >
            <FaStore size={11} /> View store
            <FaExternalLinkAlt size={8} className="text-muted" />
          </Link>

          <Menu as="div" className="relative">
            <MenuButton className="flex items-center gap-2 rounded-lg border border-line bg-white py-1.5 pl-1.5 pr-2.5 transition-colors hover:border-ink">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-ink text-[11px] font-semibold uppercase text-white">
                {(user?.username || "A").slice(0, 1)}
              </span>
              <span className="hidden text-left sm:block">
                <span className="block text-[11.5px] font-semibold leading-tight text-ink">
                  {user?.username || "Admin"}
                </span>
                <span className="block text-[9.5px] uppercase tracking-[0.08em] text-muted">
                  {superAdmin ? "Platform owner" : isAdmin ? "Administrator" : "Seller"}
                </span>
              </span>
            </MenuButton>

            <MenuItems
              transition
              anchor="bottom end"
              className="z-50 mt-2 w-60 origin-top-right rounded-xl border border-line bg-white p-1.5 shadow-lg transition duration-150 ease-out data-closed:scale-95 data-closed:opacity-0"
            >
              <div className="border-b border-line px-3 py-2.5">
                <p className="text-[12px] font-semibold text-ink">
                  {user?.username || "Admin"}
                </p>
                <p className="truncate text-[11px] text-muted">
                  {user?.email || "admin@rangva.pk"}
                </p>
                {superAdmin && (
                  <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#f8f1d9] px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-[#8a6410]">
                    <FaUserShield size={8} /> Super Admin
                  </span>
                )}
              </div>

              {superAdmin && (
                <>
                  <p className="px-3 pb-1 pt-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Operating mode
                  </p>
                  <MenuItem as={Link} to="/admin" className={itemClass}>
                    <FaUserShield size={11} className="text-muted" /> Administration
                  </MenuItem>
                  <MenuItem as={Link} to="/" className={itemClass}>
                    <FaStore size={11} className="text-muted" /> Customer storefront
                  </MenuItem>
                  <MenuItem as={Link} to="/seller" className={itemClass}>
                    <FaUserTie size={11} className="text-muted" /> Seller console
                  </MenuItem>

                  <div className="my-1 border-t border-line" />
                </>
              )}

              <MenuItem
                as={Link}
                to={isAdmin ? "/admin/settings" : "/seller"}
                className={`${itemClass} mt-1`}
              >
                <FaCog size={11} className="text-muted" /> Settings
              </MenuItem>
              <MenuItem as={Link} to="/" target="_blank" rel="noreferrer" className={itemClass}>
                <FaStore size={11} className="text-muted" /> View store
              </MenuItem>

              <div className="my-1 border-t border-line" />

              <MenuItem
                as="button"
                type="button"
                onClick={() => dispatch(logOutUser(navigate))}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[12px] text-red-600 data-focus:bg-red-50"
              >
                <FaSignOutAlt size={11} /> Sign out
              </MenuItem>
            </MenuItems>
          </Menu>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
