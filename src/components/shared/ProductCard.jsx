import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { FaHeart, FaRegHeart, FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { addToCart, toggleWishlist } from "../../store/actions";
import { formatPrice } from "../../utils/formatPrice";
import truncateText from "../../utils/truncateText";

const Stars = ({ rating = 0, count = 0 }) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4;
  return (
    <div className="rangva-card__stars">
      <span className="rangva-card__star-row">
        {[1, 2, 3, 4, 5].map((i) => {
          if (i <= full) return <FaStar key={i} />;
          if (i === full + 1 && half) return <FaStarHalfAlt key={i} />;
          return <FaRegStar key={i} className="is-empty" />;
        })}
      </span>
      <span className="rangva-card__reviews">({count || 0})</span>
    </div>
  );
};

const ProductCard = ({
  productId,
  productName,
  image,
  description,
  quantity,
  price,
  specialPrice,
  brand,
  department,
  categoryName,
  variants = [],
  avgRating = 0,
  reviewCount = 0,
  layout = "grid",
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wishlistIds = useSelector((state) => state.wishlist?.ids || []);
  const isSaved = wishlistIds.includes(productId);
  const isAvailable = Number(quantity) > 0;
  const isList = layout === "list";

  const off = price > 0 ? Math.round(((price - specialPrice) / price) * 100) : 0;
  const singleVariant = variants.length === 1 ? variants[0] : null;
  const needsChoice = variants.length > 1;

  const handleAdd = (e) => {
    e.stopPropagation();
    if (needsChoice) {
      navigate(`/products/${productId}`);
      return;
    }
    dispatch(
      addToCart(
        {
          productId,
          productName,
          image,
          description,
          quantity,
          price,
          specialPrice,
          variantLabel: singleVariant?.label,
        },
        1,
        toast,
      ),
    );
  };

  return (
    <article className={`rangva-card ${isList ? "rangva-card--list" : ""}`}>
      <div
        className="rangva-card__media"
        onClick={() => navigate(`/products/${productId}`)}
      >
        <img src={image} alt={productName} loading="lazy" className="rangva-card__img" />

        {off > 0 && <span className="rangva-card__badge">-{off}%</span>}

        <button
          onClick={(e) => {
            e.stopPropagation();
            dispatch(toggleWishlist(productId, toast));
          }}
          aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
          aria-pressed={isSaved}
          className={`rangva-card__heart ${isSaved ? "is-saved" : ""}`}
        >
          {isSaved ? (
            <FaHeart size={13} aria-hidden="true" />
          ) : (
            <FaRegHeart size={13} aria-hidden="true" />
          )}
        </button>

        {!isAvailable && (
          <div className="rangva-card__sold">
            <span>Sold out</span>
          </div>
        )}
      </div>

      <div className="rangva-card__body">
        <div className="rangva-card__meta">
          {department === "BEAUTY" ? "Beauty" : "Fashion"}
          {categoryName ? ` · ${categoryName}` : ""}
        </div>

        <h3
          className="rangva-card__name"
          onClick={() => navigate(`/products/${productId}`)}
        >
          {truncateText(productName, 46)}
        </h3>

        <Stars rating={avgRating} count={reviewCount} />

        <div className="rangva-card__variants">
          {variants.slice(0, 5).map((v) => (
            <span
              key={v.variantId}
              className={Number(v.stock) > 0 ? "" : "is-out"}
            >
              {v.label}
            </span>
          ))}
          {variants.length > 5 && (
            <span className="rangva-card__more">+{variants.length - 5}</span>
          )}
        </div>

        <div className="rangva-card__foot">
          <div className="rangva-card__prices">
            <span className="rangva-card__price">{formatPrice(specialPrice)}</span>
            {off > 0 && (
              <span className="rangva-card__was">{formatPrice(price)}</span>
            )}
            {brand && <span className="rangva-card__brand">{brand}</span>}
          </div>

          <button
            onClick={handleAdd}
            disabled={!isAvailable}
            className="rangva-card__add"
          >
            {isAvailable ? (needsChoice ? "Select" : "Add") : "Sold out"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
