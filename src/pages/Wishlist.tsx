
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";

import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { removeFromWishlist } from "../features/wishlistSlice";
import { addToCart } from "../features/cartSlice";
import {selectWishlistItems,selectWishlistCount} from "../features/wishlistSlice";

function Wishlist() {
  const dispatch = useAppDispatch();

  const wishlistItems = useAppSelector(selectWishlistItems);
  const wishlistCount = useAppSelector(selectWishlistCount);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-6xl rounded-lg bg-white p-6 shadow-sm">

        <h1 className="mb-6 flex items-center gap-2 text-2xl font-bold">
          <Heart className="fill-red-500 text-red-500" />
          Your Wishlist
        </h1>

        {wishlistCount===0 ? (
          <div className="py-16 text-center">
            <Heart size={50} className="mx-auto mb-4 text-gray-300" />

            <h2 className="text-xl font-semibold">
              Your wishlist is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Save products you love and find them here.
            </p>

            <Link
              to="/"
              className="mt-6 inline-block rounded-full bg-[#ffd814] px-6 py-2 font-medium hover:bg-[#f7ca00]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
             <h1> your wishlist has {wishlistCount} items</h1>
            {wishlistItems.map((item) => {
              const imagePath = item.image.replace(/^\/+/, "");
              const imageUrl = imagePath.startsWith("images/")
                ? imagePath
                : `images/${imagePath}`;

              return (
                <div
                  key={item.id}
                  className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center"
                >
                  <Link to={`/product/${item.id}`}>
                    <img 
                    loading="lazy"
                    decoding="async"
                      src={`${import.meta.env.BASE_URL}${imageUrl}`}
                      alt={item.name}
                      className="h-32 w-32 object-contain"
                    />
                  </Link>

                  <div className="flex-1">
                    <Link
                      to={`/product/${item.id}`}
                      className="text-lg font-semibold hover:text-blue-600"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 text-xl font-bold">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <p className="mt-1 text-sm text-green-600">
                      In Stock
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      onClick={() => dispatch(addToCart({ product: item, quantity: 1 }))}
                      className="flex items-center gap-2 rounded-full bg-[#ffd814] px-4 py-2 text-sm font-medium hover:bg-[#f7ca00]"
                    >
                      <ShoppingCart size={17} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => dispatch(removeFromWishlist(item.id))}
                      className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
}

export default Wishlist;
