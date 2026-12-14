import { FaExclamationTriangle, FaRegSmile } from "react-icons/fa";
import { FiGrid, FiList } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../shared/ProductCard";
import { fetchCategories } from "../../store/actions";
import Filter from "./Filter";
import useProductFilter from "../../hooks/useProductFilter";
import Loader from "../shared/Loader";
import Paginations from "../shared/Paginations";
import { BotanicalSpray, GoldSwoosh } from "./Decor";
import { imageUrl } from "../../utils";

/*
 * Campaign visual for the hero. The reference art direction calls for a warm
 * editorial portrait; this is the closest existing studio shot in the
 * catalogue (gold jewellery, ivory palette), so no broken or stock URL is
 * introduced. Swap the filename here when a dedicated campaign photo lands.
 */
const HERO_IMAGE = imageUrl("u_1611652022419-a9419f74343d.jpg");

const Products = () => {
  const { isLoading, errorMessage } = useSelector((state) => state.errors);
  const { products, categories, pagination } = useSelector(
    (state) => state.products,
  );
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [view, setView] = useState("grid");
  useProductFilter();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const department = searchParams.get("department");
  const category = searchParams.get("category");
  const keyword = searchParams.get("keyword");

  const heading = keyword
    ? `Search: ${keyword}`
    : category && department
    ? `${department === "BEAUTY" ? "Beauty" : "Fashion"} · ${category}`
    : category
    ? category
    : department === "FASHION"
    ? "Fashion"
    : department === "BEAUTY"
    ? "Beauty"
    : "All Products";

  const subtitle = department === "BEAUTY"
    ? "Skincare, makeup, haircare aur fragrance"
    : department === "FASHION"
    ? "Clothing, footwear aur accessories"
    : "Fashion aur beauty — dono ek hi jagah.";

  const totalItems = pagination?.totalElements || 0;
  const currentPage = Number(searchParams.get("page")) || 1;

  return (
    <div className="rangva-discovery">
      <BotanicalSpray className="rangva-botanical--left" />
      <BotanicalSpray className="rangva-botanical--right" />

      <div className="rangva-container rangva-container--wide px-4 md:px-6 rangva-discovery__inner">
        {/* Editorial hero */}
        <section className="rangva-hero">
          <div className="rangva-hero__copy">
            <nav className="rangva-hero__breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Rangva Store</Link>
              <span aria-hidden="true" className="rangva-hero__crumb-sep">
                ›
              </span>
              <Link
                to="/products"
                className="rangva-hero__crumb-current"
                aria-current="page"
              >
                All Products
              </Link>
            </nav>

            <h1 className="rangva-hero__title">{heading}</h1>
            <p className="rangva-hero__subtitle">{subtitle}</p>

            <div className="rangva-hero__rule" aria-hidden="true">
              <span />
              <span />
            </div>
          </div>

          <div className="rangva-hero__stage">
            <span className="rangva-hero__arc rangva-hero__arc--outer" aria-hidden="true" />
            <span className="rangva-hero__arc rangva-hero__arc--inner" aria-hidden="true" />

            <div className="rangva-hero__photo">
              <img src={HERO_IMAGE} alt="Rangva edit — gold jewellery campaign" />
            </div>

            <div className="rangva-hero__script">
              <span className="rangva-hero__script-text">Style Your Way</span>
              <GoldSwoosh className="rangva-hero__swoosh" />
            </div>
          </div>
        </section>

        <Filter categories={categories ? categories : []} products={products || []} />

        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader />
          </div>
        ) : errorMessage ? (
          <div className="flex flex-col items-center justify-center gap-3 py-24 text-center">
            <FaExclamationTriangle className="text-champagne-deep text-2xl" />
            <p className="text-[14px] text-stone">{errorMessage}</p>
            <Link
              to="/products"
              className="mt-1 inline-flex h-10 items-center rounded-full bg-forest px-5 text-[11px] tracking-[0.14em] uppercase font-semibold text-cream hover:bg-forest-deep transition"
            >
              Clear filters
            </Link>
          </div>
        ) : (
          <div className="rangva-results">
            <div className="rangva-results__head">
              <div className="rangva-results__count">
                <p>
                  <strong>{totalItems}</strong> item{totalItems === 1 ? "" : "s"} found
                </p>
                <span className="rangva-results__line" aria-hidden="true" />
                <p className="rangva-results__page">
                  Page {currentPage} of {pagination?.totalPages || 1}
                </p>
              </div>

              <div
                className="rangva-view-toggle"
                role="group"
                aria-label="Product view"
              >
                <button
                  type="button"
                  onClick={() => setView("grid")}
                  className={view === "grid" ? "is-active" : ""}
                  aria-label="Grid view"
                  aria-pressed={view === "grid"}
                >
                  <FiGrid size={14} aria-hidden="true" />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setView("list")}
                  className={view === "list" ? "is-active" : ""}
                  aria-label="List view"
                  aria-pressed={view === "list"}
                >
                  <FiList size={14} aria-hidden="true" />
                  List
                </button>
              </div>
            </div>

            {products && products.length > 0 ? (
              <div
                className={
                  view === "list"
                    ? "rangva-grid rangva-grid--list"
                    : "rangva-grid"
                }
              >
                {products.map((item) => (
                  <ProductCard key={item.productId} {...item} layout={view} />
                ))}
              </div>
            ) : (
              <div className="rangva-results__empty">
                <FaRegSmile className="mx-auto text-champagne mb-4" size={36} />
                <h3 className="font-display text-[22px] mb-1.5 text-stone">
                  Koi product nahi mila
                </h3>
                <p className="text-[12.5px] text-stone-muted">
                  Filters thora kam karein ya doosra keyword try karein.
                </p>
              </div>
            )}

            <div className="flex justify-center pt-10">
              <Paginations numberOfPage={pagination?.totalPages} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
