import { useEffect, useMemo, useState } from "react";
import {
  FaMoneyBillWave,
  FaRulerCombined,
  FaTag,
} from "react-icons/fa";
import { FiGrid, FiRefreshCw, FiSearch } from "react-icons/fi";
import { useSearchParams } from "react-router-dom";
import { departments, priceBands, sizeFilters } from "../../utils";

const brands = ["Rangva Studio", "Sadaa", "Naya", "Zaitoon", "Kiraan", "Meher"];
const numericSizes = ["30", "32", "34", "36", "38", "40", "41", "42", "43", "44"];

const Filter = ({ categories = [], products = [] }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("keyword") || "");

  const value = (key, fallback = "all") => searchParams.get(key) || fallback;

  const currentPrice =
    searchParams.get("minPrice") !== null && searchParams.get("maxPrice") !== null
      ? `${searchParams.get("minPrice")}-${searchParams.get("maxPrice")}`
      : "all";

  // Sizes come from the app's size model plus any size present in the loaded
  // products, so a new variant label shows up without hardcoding it here.
  const sizeOptions = useMemo(() => {
    const found = new Set();
    products.forEach((product) => {
      (product.variants || []).forEach((variant) => {
        const isSize = !variant.variantType || variant.variantType === "SIZE";
        if (isSize && variant.label) found.add(String(variant.label));
      });
    });

    const base = [...sizeFilters, ...numericSizes];
    const extras = [...found]
      .filter((size) => !base.includes(size))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    const selected = searchParams.get("size");
    const all = [...base, ...extras];
    if (selected && !all.includes(selected)) all.push(selected);
    return all;
  }, [products, searchParams]);

  const update = (changes) => {
    const next = new URLSearchParams(searchParams);
    // Any filter change starts from the first page again.
    next.delete("page");
    Object.entries(changes).forEach(([key, val]) => {
      if (val === undefined || val === null || val === "" || val === "all") {
        next.delete(key);
      } else {
        next.set(key, val);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const setPrice = (bandValue) => {
    const next = new URLSearchParams(searchParams);
    next.delete("page");
    next.delete("minPrice");
    next.delete("maxPrice");
    if (bandValue !== "all") {
      const [min, max] = bandValue.split("-");
      next.set("minPrice", min);
      next.set("maxPrice", max);
    }
    setSearchParams(next, { replace: true });
  };

  // Debounce the search box so we do not refetch on every keystroke
  useEffect(() => {
    const current = searchParams.get("keyword") || "";
    if (searchTerm === current) return undefined;
    const id = setTimeout(() => {
      const next = new URLSearchParams(searchParams);
      if (searchTerm.trim()) next.set("keyword", searchTerm.trim());
      else next.delete("keyword");
      next.delete("page");
      setSearchParams(next, { replace: true });
    }, 600);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm]);

  // Keep the box in sync when the URL changes from outside (e.g. navbar search)
  useEffect(() => {
    setSearchTerm(searchParams.get("keyword") || "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get("keyword")]);

  const clearAll = () => {
    setSearchTerm("");
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const activeCount = [
    "keyword",
    "category",
    "department",
    "brand",
    "size",
    "minPrice",
  ].filter((key) => searchParams.get(key)).length;

  return (
    <div className="rangva-filter">
      {/* Row 1: search + department + sort + clear */}
      <div className="rangva-filter__top">
        <div className="rangva-filter__search">
          <FiSearch
            className="rangva-filter__search-icon"
            size={16}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search kurtas, serums, sneakers..."
            aria-label="Search products"
            className="rangva-filter__search-input"
          />
        </div>

        <div
          role="group"
          aria-label="Department"
          className="rangva-seg"
        >
          {departments.map((d) => {
            const isActive = value("department") === d.key;
            return (
              <button
                key={d.key}
                type="button"
                onClick={() => update({ department: d.key, category: "all" })}
                aria-pressed={isActive}
                className={`rangva-seg__btn ${isActive ? "is-active" : ""}`}
              >
                {d.label}
              </button>
            );
          })}
        </div>

        <div className="rangva-select rangva-select--sort">
          <select
            value={value("sortby", "desc")}
            onChange={(e) => update({ sortby: e.target.value })}
            aria-label="Sort products"
            className="rangva-field"
          >
            <option value="desc">Newest first</option>
            <option value="asc">Price: Low to High</option>
          </select>
        </div>

        <button type="button" onClick={clearAll} className="rangva-clear">
          <FiRefreshCw size={14} aria-hidden="true" />
          Clear
          {activeCount > 0 && (
            <span className="rangva-clear__count">{activeCount}</span>
          )}
        </button>
      </div>

      {/* Row 2: category / brand / price */}
      <div className="rangva-filter__grid">
        <div className="rangva-field-group">
          <label htmlFor="filter-category" className="rangva-field-label">
            <FiGrid aria-hidden="true" /> Category
          </label>
          <div className="rangva-select">
            <select
              id="filter-category"
              value={value("category")}
              onChange={(e) => update({ category: e.target.value })}
              className="rangva-field"
            >
              <option value="all">All categories</option>
              {categories.map((c) => (
                <option key={c.categoryId} value={c.categoryName}>
                  {c.categoryName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rangva-field-group">
          <label htmlFor="filter-brand" className="rangva-field-label">
            <FaTag aria-hidden="true" /> Brand
          </label>
          <div className="rangva-select">
            <select
              id="filter-brand"
              value={value("brand")}
              onChange={(e) => update({ brand: e.target.value })}
              className="rangva-field"
            >
              <option value="all">All brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="rangva-field-group">
          <label htmlFor="filter-price" className="rangva-field-label">
            <FaMoneyBillWave aria-hidden="true" /> Price
          </label>
          <div className="rangva-select">
            <select
              id="filter-price"
              value={currentPrice}
              onChange={(e) => setPrice(e.target.value)}
              className="rangva-field"
            >
              <option value="all">Any price</option>
              {priceBands.map((band) => (
                <option key={band.label} value={`${band.min}-${band.max}`}>
                  {band.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Row 3: sizes */}
      <div className="rangva-filter__sizes">
        <div className="rangva-field-label rangva-field-label--size">
          <FaRulerCombined aria-hidden="true" /> Size
        </div>
        <div className="rangva-size-pills" role="group" aria-label="Size filter">
          <button
            type="button"
            onClick={() => update({ size: "all" })}
            aria-pressed={value("size") === "all"}
            className={`rangva-pill ${value("size") === "all" ? "is-active" : ""}`}
          >
            All
          </button>
          {sizeOptions.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => update({ size })}
              aria-pressed={value("size") === size}
              className={`rangva-pill ${value("size") === size ? "is-active" : ""}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filter;
