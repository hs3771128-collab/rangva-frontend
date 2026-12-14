import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { RxCross2 } from "react-icons/rx";
import AdminSidebar from "./layout/AdminSidebar";
import AdminHeader from "./layout/AdminHeader";

const SIDEBAR_KEY = "rangva.admin.sidebar";

/**
 * Dedicated admin shell. It intentionally does not render the customer
 * navbar, wishlist, cart or profile controls — the console owns the screen.
 */
const AdminLayout = () => {
  const pathname = useLocation().pathname;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === "collapsed";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    try {
      localStorage.setItem(SIDEBAR_KEY, collapsed ? "collapsed" : "expanded");
    } catch {
      // Private mode can block storage; the layout simply stays expanded.
    }
  }, [collapsed]);

  return (
    <div className="min-h-screen bg-[#f6f4f1]">
      {/* Mobile drawer */}
      <Dialog
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        className="relative z-50 lg:hidden"
      >
        <DialogBackdrop
          transition
          className="fixed inset-0 bg-ink/60 backdrop-blur-[2px] transition-opacity duration-200 data-closed:opacity-0"
        />
        <div className="fixed inset-0 flex">
          <DialogPanel
            transition
            className="relative flex w-72 max-w-[85vw] flex-col transition duration-200 ease-out data-closed:-translate-x-full"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 z-10 grid h-8 w-8 place-items-center rounded-lg text-white/60 hover:bg-white/10 hover:text-white"
              aria-label="Close sidebar"
            >
              <RxCross2 size={16} />
            </button>
            <AdminSidebar onNavigate={() => setMobileOpen(false)} />
          </DialogPanel>
        </div>
      </Dialog>

      {/* Desktop sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 hidden transition-[width] duration-200 lg:block ${
          collapsed ? "w-20" : "w-72"
        }`}
      >
        <AdminSidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed((value) => !value)}
        />
      </aside>

      <div
        className={`flex min-h-screen flex-col transition-[padding] duration-200 ${
          collapsed ? "lg:pl-20" : "lg:pl-72"
        }`}
      >
        <AdminHeader onOpenSidebar={() => setMobileOpen(true)} />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1440px]">
            <Outlet />
          </div>
        </main>

        <footer className="border-t border-line px-4 py-4 text-[10.5px] text-muted sm:px-6 lg:px-8">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-1.5 sm:flex-row">
            <span>Rangva console · {new Date().getFullYear()}</span>
            <span>Prices in PKR · Karachi, Pakistan</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default AdminLayout;
