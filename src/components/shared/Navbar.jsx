import { useEffect, useState } from "react";
import { FaHeart, FaRegHeart, FaShoppingBag, FaSignInAlt } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import UserMenu from "../UserMenu";
import AnnouncementTicker from "./AnnouncementTicker";
import { fetchWishlist } from "../../store/actions";

const NAV_LINKS = [
  { key: "new", label: "New In", to: "/products?sortby=desc" },
  { key: "women", label: "Women", to: "/products?category=Women" },
  { key: "men", label: "Men", to: "/products?category=Men" },
  { key: "beauty", label: "Beauty", to: "/products?department=BEAUTY" },
  { key: "sale", label: "Sale", to: "/products?sortby=asc" },
];

const Navbar = () => {
    const [navbarOpen, setNavbarOpen] = useState(false);
    const { cart } = useSelector((state) => state.carts);
    const { user } = useSelector((state) => state.auth);
    const wishlistIds = useSelector((state) => state.wishlist?.ids || []);
    const dispatch = useDispatch();

    const [searchTerm, setSearchTerm] = useState("");
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const currentSearchTerm = searchParams.get("keyword") || "";
        setSearchTerm(currentSearchTerm);
    }, [searchParams]);

    useEffect(() => {
        if (user) {
            dispatch(fetchWishlist());
        }
    }, [user, dispatch]);

    // Close the mobile drawer whenever the route changes.
    useEffect(() => {
        setNavbarOpen(false);
    }, [location.pathname, location.search]);

    const handleSearchSubmit = (event) => {
        event?.preventDefault();
        const params = new URLSearchParams(searchParams);
        params.delete("page");
        if (searchTerm.trim()) {
            params.set("keyword", searchTerm.trim());
        } else {
            params.delete("keyword");
        }
        navigate(`/products?${params.toString()}`);
        setNavbarOpen(false);
    };

    const isActive = (key) => {
        if (location.pathname !== "/products") return false;
        const category = searchParams.get("category");
        const department = searchParams.get("department");
        const sortby = searchParams.get("sortby");
        switch (key) {
            case "new":
                return !category && !department && (!sortby || sortby === "desc");
            case "women":
                return category === "Women";
            case "men":
                return category === "Men";
            case "beauty":
                return department === "BEAUTY";
            case "sale":
                return sortby === "asc" && !category && !department;
            default:
                return false;
        }
    };

    const searchForm = (extraClass, inputId) => (
        <form
            role="search"
            aria-label="Search products"
            onSubmit={handleSearchSubmit}
            className={`rangva-search ${extraClass}`}
        >
            <FiSearch className="text-champagne shrink-0" size={16} aria-hidden="true" />
            <input
                id={inputId}
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search lawn, serums, sneakers…"
                aria-label="Search products"
                className="bg-transparent outline-none text-[13px] w-full min-w-0 text-stone placeholder:text-stone-muted"
            />
        </form>
    );

    return (
        <>
            <AnnouncementTicker />

            <header className="rangva-header sticky top-0 z-50">
                <div className="rangva-container rangva-container--wide px-4 lg:px-6 flex items-center gap-3 lg:gap-6 h-16 lg:h-[74px]">
                    {/* Brand */}
                    <Link to="/" className="flex flex-col leading-none shrink-0" aria-label="Rangva home">
                        <span className="font-display text-[22px] sm:text-[25px] tracking-[0.2em] font-semibold text-forest">
                            RANG<span className="text-champagne">VA</span>
                        </span>
                        <span className="text-[9.5px] text-stone-muted mt-1 tracking-[0.12em]">
                            فیشن اور خوبصورتی
                        </span>
                    </Link>

                    {/* Desktop nav */}
                    <nav
                        aria-label="Main navigation"
                        className="hidden lg:flex items-center gap-5 xl:gap-7"
                    >
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.key}
                                to={link.to}
                                className={`rangva-nav-link ${isActive(link.key) ? "is-active" : ""}`}
                                aria-current={isActive(link.key) ? "page" : undefined}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop search */}
                    {searchForm("hidden md:flex ml-auto w-[210px] xl:w-[290px]", "navbar-search")}

                    {/* Actions */}
                    <div className="flex items-center gap-2 ml-auto md:ml-0">
                        <Link
                            to="/wishlist"
                            title="Wishlist"
                            aria-label={`Wishlist${wishlistIds.length ? `, ${wishlistIds.length} saved` : ""}`}
                            className="rangva-icon-btn grid place-items-center"
                        >
                            {wishlistIds.length > 0 ? (
                                <FaHeart size={14} className="text-champagne-deep" />
                            ) : (
                                <FaRegHeart size={14} />
                            )}
                            {wishlistIds.length > 0 && (
                                <span className="rangva-icon-btn__badge">{wishlistIds.length}</span>
                            )}
                        </Link>

                        <Link
                            to="/cart"
                            title="Cart"
                            aria-label={`Shopping bag, ${cart?.length || 0} item${(cart?.length || 0) === 1 ? "" : "s"}`}
                            className="rangva-icon-btn grid place-items-center"
                        >
                            <FaShoppingBag size={14} />
                            <span className="rangva-icon-btn__badge">{cart?.length || 0}</span>
                        </Link>

                        {user && user.id ? (
                            <div className="text-stone hidden sm:block">
                                <UserMenu />
                            </div>
                        ) : (
                            <Link to="/login" className="rangva-login-btn hidden sm:inline-flex">
                                <FaSignInAlt size={11} aria-hidden="true" /> Login
                            </Link>
                        )}

                        <button
                            onClick={() => setNavbarOpen(!navbarOpen)}
                            className="rangva-icon-btn lg:hidden grid place-items-center"
                            aria-label={navbarOpen ? "Close menu" : "Open menu"}
                            aria-expanded={navbarOpen}
                            aria-controls="mobile-menu"
                        >
                            {navbarOpen ? <RxCross2 size={22} /> : <IoIosMenu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                <div
                    id="mobile-menu"
                    className={`lg:hidden overflow-hidden transition-all duration-200 bg-cream border-t border-warmline ${
                        navbarOpen ? "max-h-[560px]" : "max-h-0"
                    }`}
                >
                    <div className="px-4 py-4 space-y-3">
                        {searchForm("flex md:hidden", "mobile-search")}
                        <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.key}
                                    to={link.to}
                                    className={`px-4 py-2.5 rounded-xl border text-[11.5px] tracking-[0.12em] uppercase transition ${
                                        isActive(link.key)
                                            ? "bg-forest text-cream border-forest"
                                            : "bg-panel text-stone border-warmline hover:border-champagne"
                                    }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                        {!user?.id && (
                            <Link to="/login" className="rangva-login-btn flex w-full justify-center">
                                <FaSignInAlt size={12} aria-hidden="true" /> Login
                            </Link>
                        )}
                    </div>
                </div>
            </header>
        </>
    );
};

export default Navbar;
