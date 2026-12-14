import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaBoxOpen,
  FaRupeeSign,
  FaShoppingCart,
  FaStore,
} from "react-icons/fa";
import { sellerAnalyticsAction } from "../../../store/actions";
import { formatPrice } from "../../../utils/formatPrice";
import PageHeader from "../../admin/ui/PageHeader";
import StatCard from "../../admin/ui/StatCard";
import InlineError from "../../admin/ui/InlineError";
import { btnPrimary, btnSecondary } from "../../admin/ui/styles";
import { isSuperAdmin } from "../../../utils";

const SellerDashboard = () => {
  const dispatch = useDispatch();
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const { sellerAnalytics = {} } = useSelector((state) => state.admin);
  const { user } = useSelector((state) => state.auth);
  const superAdmin = isSuperAdmin(user);

  useEffect(() => {
    dispatch(sellerAnalyticsAction());
  }, [dispatch]);

  const productCount = sellerAnalytics.productCount ?? 0;
  const totalOrders = sellerAnalytics.totalOrders ?? 0;
  const totalRevenue = Number(sellerAnalytics.totalRevenue ?? 0);

  return (
    <div>
      <PageHeader
        eyebrow="Seller console"
        title={`Assalam-o-Alaikum, ${user?.username || "Seller"}`}
        description="Yahan sirf aap ke products, orders aur revenue dikhte hain."
      >
        <Link to="/seller/products" className={btnPrimary}>
          Manage products <FaArrowRight size={10} />
        </Link>
        <Link to="/seller/orders" className={btnSecondary}>
          My orders
        </Link>
      </PageHeader>

      {superAdmin && (
        <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#e8d9a8] bg-[#fdf8e9] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#8a6410]">
              Super Admin · Seller mode
            </p>
            <p className="mt-1 text-[12.5px] leading-6 text-[#6d5a2a]">
              Yeh preview aap ke apne seller account ka data dikhata hai. Kisi bhi
              seller ka data manage karne ke liye Sellers → workspace use karein.
            </p>
          </div>
          <Link to="/admin/sellers" className={btnSecondary}>
            <FaStore size={11} /> Open seller workspace
          </Link>
        </div>
      )}

      {errorMessage && !isLoading ? (
        <InlineError
          message={errorMessage}
          onRetry={() => dispatch(sellerAnalyticsAction())}
        />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard
              label="My products"
              value={isLoading ? "—" : productCount}
              hint="Sirf aapki listings"
              Icon={FaBoxOpen}
              tone="sage"
            />
            <StatCard
              label="My orders"
              value={isLoading ? "—" : totalOrders}
              hint="Jinme aapke products hain"
              Icon={FaShoppingCart}
              tone="terra"
            />
            <StatCard
              label="My revenue"
              value={isLoading ? "—" : formatPrice(totalRevenue)}
              hint="Price × quantity (PKR)"
              Icon={FaRupeeSign}
              tone="gold"
            />
          </div>

          <section className="rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgba(28,26,23,0.04)] sm:p-6">
            <h2 className="font-display text-[19px] text-ink">Quick actions</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link to="/seller/products" className={btnPrimary}>
                Add / manage products
              </Link>
              <Link to="/seller/orders" className={btnSecondary}>
                View my orders
              </Link>
              <Link to="/" target="_blank" rel="noreferrer" className={btnSecondary}>
                <FaStore size={11} /> Visit store
              </Link>
            </div>
            <ul className="mt-5 space-y-1.5 border-t border-line pt-4 text-[12.5px] text-muted">
              <li>• Naya product add karne ke liye “Add / manage products” par jayein.</li>
              <li>• Order status update sirf usi order par hota hai jisme aapke products hon.</li>
              <li>• Revenue aapke products ki sale (price × quantity) ka total hai.</li>
            </ul>
          </section>
        </div>
      )}
    </div>
  );
};

export default SellerDashboard;
