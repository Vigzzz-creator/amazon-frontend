
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { Link } from "react-router-dom";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cartSlice";
import { Trash2, Minus, Plus } from "lucide-react";
import { selectCartItems,selectCartTotalItems,selectCartSubtotal,selectIsCartEmpty,} from "../features/cartSlice";

function Cart() {
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(selectCartItems);
    

  // Calculate total quantity
  const totalItems = useAppSelector(selectCartTotalItems);

  // Calculate subtotal
  const subtotal = useAppSelector(selectCartSubtotal);

  // Check if cart is empty
  const isCartEmpty = useAppSelector(selectIsCartEmpty);

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <div className="mx-auto max-w-6xl rounded-lg bg-white p-6">

        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Shopping Cart
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          {totalItems} items in your cart
        </p>

        {isCartEmpty ? (
          <div className="py-10 text-center">
            <p className="mb-4 text-lg text-gray-600">
              Your cart is empty.
            </p>

            <Link
              to="/"
              className="rounded-full bg-[#ffd814] px-6 py-2 font-medium text-gray-900 hover:bg-[#f7ca00]"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

            {/* Cart Products */}
            <div className="space-y-5 md:col-span-2">
              {cartItems.map((item) => {
                const imagePath = item.image.replace(/^\/+/, "");
                const imageUrl = imagePath.startsWith("images/")
                  ? imagePath
                  : `images/${imagePath}`;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center"
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}${imageUrl}`}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                      className="h-28 w-28 object-contain"
                    />

                    <div className="flex-1">
                    <h2 className="text-lg font-semibold">
                      {item.name}
                    </h2>

                    <p className="mt-2 text-lg font-bold">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <p
                      className={`mt-1 text-sm font-medium ${item.stock - item.quantity > 0
                          ? "text-green-700"
                          : "text-red-600"
                        }`}
                    >
                      {item.stock - item.quantity > 0
                        ? `${item.stock - item.quantity} units remaining`
                        : "Maximum available quantity selected"}
                    </p>
                    {/* Quantity Controls */}
                    <div className="mt-3 flex items-center gap-3">

                      <button
                        onClick={() =>
                          dispatch(decreaseQuantity(item.id))
                        }
                        disabled={item.quantity === 1}
                        className="rounded border p-1 hover:bg-gray-100 disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          dispatch(increaseQuantity(item.id))
                        }
                        disabled={item.quantity >= item.stock}
                        className="rounded border p-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="Increase quantity"
                      >
                        <Plus size={16} />
                      </button>

                      <button
                        onClick={() =>
                          dispatch(removeFromCart(item.id))
                        }
                        className="ml-2 flex items-center gap-1 text-sm text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={16} />
                        Remove
                      </button>

                    </div>
                    </div>

                    <p className="text-lg font-bold">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Subtotal */}
            <div className="h-fit rounded-lg border p-5">
              <h2 className="text-xl font-bold">
                Subtotal ({totalItems} items)
              </h2>

              <p className="my-4 text-2xl font-bold">
                ₹{subtotal.toLocaleString("en-IN")}
              </p>

              <button className="w-full rounded-full bg-[#ffd814] py-2 font-medium hover:bg-[#f7ca00]">
                Proceed to Buy
              </button>
            </div>
              {cartItems.length > 0 && (
                <Link
                  to="/checkout"
                  className="mt-4 block rounded-full bg-yellow-400 px-4 py-2 text-center font-semibold hover:bg-yellow-500"
                >
                  Proceed to Checkout
                </Link>
              )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
