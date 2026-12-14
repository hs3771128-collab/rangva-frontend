import {
  FaFire,
  FaFlag,
  FaHeart,
  FaMoneyBillWave,
  FaShieldAlt,
  FaTruck,
  FaUndoAlt,
} from "react-icons/fa";

/**
 * Store announcement ticker content.
 *
 * Add, remove or reorder entries here — the ticker repeats them
 * automatically, so no component change is needed. `icon` is any react-icon
 * component and is rendered in champagne gold.
 */
export const ANNOUNCEMENTS = [
  { icon: FaTruck, text: "Free Delivery Across Pakistan" },
  { icon: FaShieldAlt, text: "Secure Payments" },
  { icon: FaUndoAlt, text: "Easy Returns" },
  { icon: FaMoneyBillWave, text: "Cash on Delivery Available" },
  { icon: FaFlag, text: "Proudly Pakistani — Fashion with Pride" },
  { icon: FaFire, text: "Exclusive Deals — Shop Your Favourites Today" },
  { icon: FaHeart, text: "Thank You for Shopping with Rangva" },
];
