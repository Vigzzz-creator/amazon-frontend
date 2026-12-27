
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { placeOrder } from "../features/orderSlice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { clearCart } from "../features/cartSlice";
import {
  selectAddress, // <-- was SelectedAddressId
  selectAddressItems,
  selectSelectedAddressId,
  selectSelectedAddress,
} from "../features/addressSlice";
import {selectCartItems,selectCartTotalItems,selectCartSubtotal,} from "../features/cartSlice";

type PaymentMethod = "UPI" | "Card" | "COD" | "Net Banking";
type PaymentStatus = "Idle" | "Processing" | "Success" | "Failed";

function Checkout() {
  const cartItems = useAppSelector(selectCartItems);
  const totalItems = useAppSelector(selectCartTotalItems);
  const subtotal = useAppSelector(selectCartSubtotal);

  const savedAddresses = useAppSelector(selectAddressItems);
  const selectedAddress = useAppSelector(selectSelectedAddress);
 const selectedAddressId = useAppSelector(selectSelectedAddressId);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Buy Now item
  const buyNowItem = location.state?.buyNowItem as
    | (typeof cartItems)[number]
    | undefined;

  // Items being purchased
  const checkoutItems = buyNowItem ? [buyNowItem] : cartItems;

  // Payment states
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("UPI");

  const [upiId, setUpiId] = useState("");

  const [paymentStatus, setPaymentStatus] =
    useState<PaymentStatus>("Idle");
 
  // Handle order submission
  const handlePlaceOrder = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Prevent duplicate submissions
    if (paymentStatus === "Processing") {
      return;
    }

    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    // Validate UPI ID
    if (
      paymentMethod === "UPI" &&
      !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())
    ) {
      alert("Please enter a valid UPI ID");
      return;
    }

    // Create and save order
    const saveOrder = (
      status: "Paid" | "Pending",
      transactionId: string | null
    ) => {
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

        payment: {
          method: paymentMethod,
          status,
          transactionId,
        },
      };

      dispatch(placeOrder(order));

      // Clear cart only for normal checkout
      if (!buyNowItem) {
        dispatch(clearCart());
      }

      navigate("/order-confirmation");
    };

    // COD does not need online payment simulation
    if (paymentMethod === "COD") {
      saveOrder("Pending", null);
      return;
    }

    // Card and Net Banking are not implemented yet
    if (paymentMethod !== "UPI") {
      alert("This payment method is not available yet.");
      return;
    }

    // Simulate UPI payment (demo only)
    setPaymentStatus("Processing");

    setTimeout(() => {
      setPaymentStatus("Success");

      saveOrder("Paid", `TXN-${Date.now()}`);
    }, 2000);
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
            className="rounded-xl border bg-blue p-6 md:col-span-2"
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

                         {item.isDefault && (
                            <span className="ml-2 text-sm text-green-600">
                              DEFAULT
                            </span>
                          )}
                       
                       
                        <p className="font-semibold">
                          {item.fullName}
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

            {/* Payment Method */}
            <div className="mt-8 border-t pt-6">

              <h2 className="mb-4 text-xl font-semibold">
                Select Payment Method
              </h2>

              <div className="space-y-4">

                <label className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "UPI"}
                    onChange={() => setPaymentMethod("UPI")}
                  />
                  UPI
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "Card"}
                    onChange={() => setPaymentMethod("Card")}
                  />
                  Credit / Debit Card
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "Net Banking"}
                    onChange={() => setPaymentMethod("Net Banking")}
                  />
                  Net Banking
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "COD"}
                    onChange={() => setPaymentMethod("COD")}
                  />
                  Cash on Delivery
                </label>

              </div>

              {/* UPI */}
              {paymentMethod === "UPI" && (
                <div className="mt-4">
                  <label className="mb-2 block font-medium">
                    Enter UPI ID
                  </label>

                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="example@upi"
                    className="w-full rounded-lg border p-2"
                  />
                </div>
              )}

              {/* Card */}
              {paymentMethod === "Card" && (
                <p className="mt-4 text-sm text-gray-600">
                  Card payment simulation will be added next.
                  Do not enter real card information.
                </p>
              )}

              {/* Net Banking */}
              {paymentMethod === "Net Banking" && (
                <p className="mt-4 text-sm text-gray-600">
                  Net Banking simulation will be added next.
                </p>
              )}

              {/* COD */}
              {paymentMethod === "COD" && (
                <p className="mt-4 text-sm text-green-700">
                  Pay when your order is delivered.
                </p>
              )}

            </div>

            {/* Payment Status */}
            <p className="mt-4">
              Payment Status: {paymentStatus}
            </p>

            {/* Place Order */}
            <button
              type="submit"
              disabled={
                savedAddresses.length === 0 ||
                paymentStatus === "Processing"
              }
              className="mt-6 w-full rounded-lg bg-yellow-400 px-4 py-3 font-semibold hover:bg-yellow-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {paymentStatus === "Processing"
                ? "Processing..."
                : paymentMethod === "COD"
                  ? "Place Order"
                  : `Pay ₹${subtotal.toLocaleString("en-IN")}`}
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
                className="flex justify-between gap-3 border-b py-2"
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
              <span>Total Items</span>
              <span>
                {totalItems}
              </span>
            </div>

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
