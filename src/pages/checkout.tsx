
import { Link, useNavigate, useLocation } from "react-router-dom";
import { placeOrder } from "../features/orderSlice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { clearCart } from "../features/cartSlice";
import { selectAddress } from "../features/addressSlice";

function Checkout() {
  const cartItems = useAppSelector((state) => state.cart.items);

  const savedAddresses = useAppSelector(
    (state) => state.address.items
  );

  const selectedAddressId = useAppSelector(
    (state) => state.address.selectedAddressId
  );

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Buy Now item
  const buyNowItem = location.state?.buyNowItem as
    | (typeof cartItems)[number]
    | undefined;

  // Items being purchased
  const checkoutItems = buyNowItem ? [buyNowItem] : cartItems;

  // Calculate subtotal
  const subtotal = checkoutItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Handle order submission
  const handlePlaceOrder = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Find selected address
    const selectedAddress = savedAddresses.find(
      (item) => item.id === selectedAddressId
    );

    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    const order = {
      orderId: `ORD-${Date.now()}`,
      items: checkoutItems,
      shipping: {
        fullName: selectedAddress.fullName,
        phone: selectedAddress.phone,
        address: selectedAddress.address,
        city: selectedAddress.city,
        state: selectedAddress.state,
        pinCode: selectedAddress.pinCode,
      },
      total: subtotal,
    };

    dispatch(placeOrder(order));

    // Clear cart only for normal checkout
    if (!buyNowItem) {
      dispatch(clearCart());
    }

    navigate("/order-confirmation");
  };

  return (
    <div className="mx-auto max-w-6xl p-4">
      <Link
        to="/cart"
        className="text-blue-600 hover:underline"
      >
        ← Back to Cart
      </Link>

      <h1 className="my-6 text-3xl font-bold">
        Checkout
      </h1>

      {checkoutItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-3">

          {/* Shipping Address */}
          <form
            onSubmit={handlePlaceOrder}
            className="rounded-xl border bg-white p-6 md:col-span-2"
            noValidate
          >
            <h2 className="mb-5 text-xl font-semibold">
              Select Delivery Address
            </h2>

            {savedAddresses.length === 0 ? (
              <div>
                <p className="mb-3 text-gray-600">
                  You haven't saved any delivery addresses.
                </p>

                <Link
                  to="/saved-address"
                  className="text-blue-600 hover:underline"
                >
                  Add a new address
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {savedAddresses.map((item) => (
                  <label
                    key={item.id}
                    className={`block cursor-pointer rounded-lg border p-4 ${
                      selectedAddressId === item.id
                        ? "border-orange-500 bg-orange-50"
                        : "border-gray-300"
                    }`}
                  >
                    <div className="flex gap-3">
                      <input
                        type="radio"
                        name="deliveryAddress"
                        checked={selectedAddressId === item.id}
                        onChange={() =>
                          dispatch(selectAddress(item.id))
                        }
                      />

                      <div>
                        <p className="font-semibold">
                          {item.fullName}

                          {item.isDefault && (
                            <span className="ml-2 text-sm text-green-600">
                              DEFAULT
                            </span>
                          )}
                        </p>

                        <p>{item.phone}</p>
                        <p>{item.address}</p>

                        <p>
                          {item.city}, {item.state} - {item.pinCode}
                        </p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            )}

            <Link
              to="/saved-address"
              className="mt-4 inline-block text-blue-600 hover:underline"
            >
              + Add or manage addresses
            </Link>

            <button
              type="submit"
              disabled={savedAddresses.length === 0}
              className="mt-6 w-full rounded-lg bg-yellow-400 px-4 py-3 font-semibold hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Place Order
            </button>
          </form>

          {/* Order Summary */}
          <div className="h-fit rounded-xl border bg-white p-6">
            <h2 className="mb-4 text-xl font-semibold">
              Order Summary
            </h2>

            {checkoutItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-3 border-b py-3"
              >
                <div>
                  <p className="font-medium">
                    {item.name}
                  </p>

                  <p className="text-sm text-gray-600">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <p>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}

            <div className="mt-4 flex justify-between">
              <span>Subtotal</span>
              <span>
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="mt-2 flex justify-between">
              <span>Delivery</span>
              <span className="text-green-600">
                Free
              </span>
            </div>

            <div className="mt-4 flex justify-between border-t pt-4 text-lg font-bold">
              <span>Order Total</span>

              <span className="text-red-700">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

export default Checkout;
