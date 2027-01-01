
import {memo} from "react";
import type { Product } from "../types/types";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import {useAppDispatch, useAppSelector,} from "../hooks/hooks";
import { addToCart } from "../features/cartSlice";
import {addToWishlist,removeFromWishlist,} from "../features/wishlistSlice";

type ProductCardProps = {
  product: Product;
};

function ProductCard({ product }: ProductCardProps) {
  const dispatch = useAppDispatch();

  // Check whether this product is already in the wishlist
  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => item.id === product.id)
  );

  // Add or remove product from wishlist
  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };


  return (
    <div className="w-full rounded-lg bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      {/* Wishlist Button */}
      <button
        onClick={handleWishlist}
        aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className="mb-2 ml-auto block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
      >
        <Heart
          size={24}
          className={
            isWishlisted
              ? "fill-red-500 text-red-500"
              : "text-gray-500 hover:text-red-500"
          }
        />
      </button>

      {/* Product Image and Name */}
      <Link to={`/product/${product.id}`}>
        <img
          src={`${import.meta.env.BASE_URL}${product.image.replace(/^\//, "")}`}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="h-48 w-full object-contain focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        />

        <h2 className="mt-3 min-h-14 line-clamp-2 text-lg font-semibold text-gray-900">
          {product.name}
        </h2>
      </Link>

      {/* Product Price */}
      <p className="mt-2 text-xl font-bold text-gray-900">
        ₹{product.price.toLocaleString("en-IN")}
      </p>

      {/* Product Rating */}
      <div className="mt-2 flex items-center gap-1">
        <Star
          size={17}
          className="fill-yellow-400 text-yellow-400"
        />
        <span className="text-sm font-medium text-gray-700">
          {product.rating}
        </span>
        <span className="text-xs text-gray-500">
          out of 5
        </span>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={() => dispatch(
  addToCart({product: product,quantity: 1,}))}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#ffd814] px-4 py-2 text-sm font-medium text-gray-900 transition hover:bg-[#f7ca00]"
      >
        <ShoppingCart size={18} />
        Add to Cart
      </button>

    </div>
  );
}

export default memo(ProductCard);
