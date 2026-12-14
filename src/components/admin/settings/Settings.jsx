import React from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FaCheckCircle,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGlobe,
  FaSignOutAlt,
  FaStore,
  FaTruck,
  FaUserShield,
} from "react-icons/fa";
import { logOutUser } from "../../../store/actions";
import { FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from "../../../utils/formatPrice";
import PageHeader from "../ui/PageHeader";
import { btnSecondary } from "../ui/styles";

const API_URL =
  import.meta.env.VITE_BACK_END_URL ?? "http://localhost:8080";

const Field = ({ icon, label, value }) => (
  <div className="flex items-start gap-3 px-5 py-4">
    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-ivory text-muted">
      {React.createElement(icon, { size: 12 })}
    </span>
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
        {label}
      </p>
      <p className="mt-0.5 break-words text-[13px] font-medium text-ink">
        {value || "—"}
      </p>
    </div>
  </div>
);

const Card = ({ title, description, children }) => (
  <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_1px_2px_rgba(28,26,23,0.04)]">
    <div className="border-b border-line px-5 py-4">
      <h2 className="font-display text-[19px] leading-none text-ink">{title}</h2>
      {description && (
        <p className="mt-1 text-[11.5px] text-muted">{description}</p>
      )}
    </div>
    {children}
  </section>
);

const Settings = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const roles = (user?.roles || []).map((role) =>
    String(role).replace("ROLE_", ""),
  );

  return (
    <div>
      <PageHeader
        eyebrow="System"
        title="Settings"
        description="Console aur account ki read-only details. Storefront settings backend config se aati hain."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Card title="Account" description="Aapka authenticated session">
          <div className="divide-y divide-line">
            <Field icon={FaUserShield} label="Username" value={user?.username} />
            <Field icon={FaEnvelope} label="Email" value={user?.email} />
            <Field
              icon={FaCheckCircle}
              label="Roles"
              value={roles.length > 0 ? roles.join(", ") : "—"}
            />
          </div>
          <div className="border-t border-line bg-[#fdfbf8] px-5 py-3.5">
            <button
              type="button"
              onClick={() => dispatch(logOutUser(navigate))}
              className={`${btnSecondary} text-red-600 hover:border-red-400`}
            >
              <FaSignOutAlt size={11} /> Sign out
            </button>
          </div>
        </Card>

        <Card title="Storefront" description="Public site aur API endpoints">
          <div className="divide-y divide-line">
            <Field icon={FaStore} label="Store URL" value={window.location.origin} />
            <Field icon={FaGlobe} label="API base" value={API_URL} />
            <Field
              icon={FaTruck}
              label="Delivery"
              value={`Free over Rs. ${FREE_DELIVERY_THRESHOLD.toLocaleString(
                "en-PK",
              )} · otherwise Rs. ${DELIVERY_FEE}`}
            />
          </div>
          <div className="border-t border-line bg-[#fdfbf8] px-5 py-3.5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className={btnSecondary}
            >
              <FaExternalLinkAlt size={11} /> Open storefront
            </a>
          </div>
        </Card>
      </div>

      <div className="mt-5 rounded-2xl border border-line bg-[#fdfbf8] p-5">
        <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
          Super Admin operating modes
        </h3>
        <p className="mt-2 max-w-3xl text-[12.5px] leading-6 text-muted">
          Ek hi account se teen modes: <strong>Administration</strong> (poora
          console), <strong>Customer storefront</strong> (cart, wishlist, COD
          checkout as a customer) aur <strong>Seller console</strong>. Seller
          data kisi bhi seller ke liye Sellers → workspace se manage hota hai,
          jabke normal sellers sirf apna data dekhte hain. Role changes,
          refunds aur suspensions audit log me record hote hain.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a href="/admin/users" className={btnSecondary}>
            <FaUserShield size={11} /> Manage users
          </a>
          <a href="/admin/sellers" className={btnSecondary}>
            <FaStore size={11} /> Seller workspace
          </a>
          <a href="/" className={btnSecondary}>
            <FaExternalLinkAlt size={11} /> Customer mode
          </a>
        </div>
      </div>
    </div>
  );
};

export default Settings;
