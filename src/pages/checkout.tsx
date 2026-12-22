import { useState } from "react";
import { Link,useNavigate , useLocation } from "react-router-dom";
import { placeOrder } from "../features/orderSlice";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { clearCart } from "../features/cartSlice";

function Checkout() {
  const cartItems = useAppSelector((state) => state.cart.items);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const buyNowItem = location.state?.buyNowItem as 
  | (typeof cartItems)[number]| undefined;

const checkoutItems = buyNowItem ? [buyNowItem] : cartItems;
  // Form state
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");

  // Error state
  const [nameError, setNameError] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [addressError, setAddressError] = useState("");
  const [cityError, setCityError] = useState("");
  const [stateError, setStateError] = useState("");
  const [pinCodeError, setPinCodeError] = useState("");

  // Calculate subtotal
  const subtotal = checkoutItems.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

  // Validate all fields
  const validateForm = () => {
    let isValid = true;

    if (fullName.trim() === "") {
      setNameError("Please enter your full name");
      isValid = false;
    } else {
      setNameError("");
    }

    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setPhoneError("Enter a valid 10-digit mobile number");
      isValid = false;
    } else {
      setPhoneError("");
    }

    if (address.trim().length < 5) {
      setAddressError("Please enter a complete street address");
      isValid = false;
    } else {
      setAddressError("");
    }

    if (city.trim() === "") {
      setCityError("Please enter your city");
      isValid = false;
    } else {
      setCityError("");
    }

    if (state.trim() === "") {
      setStateError("Please enter your state");
      isValid = false;
    } else {
      setStateError("");
    }

    if (!/^[1-9]\d{5}$/.test(pinCode.trim())) {
      setPinCodeError("Enter a valid 6-digit PIN code");
      isValid = false;
    } else {
      setPinCodeError("");
    }

    return isValid;
  };

  // Handle form submission
  const handlePlaceOrder = (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  const order = {
    orderId: `ORD-${Date.now()}`,
    items: checkoutItems,
    shipping: {
      fullName,
      phone,
      address,
      city,
      state,
      pinCode,
    },
    total: subtotal,
  };

  dispatch(placeOrder(order));
  if (!buyNowItem) {
  dispatch(clearCart());
}
  navigate("/order-confirmation");
};
  const inputClass =
    "w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400";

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
              Shipping Address
            </h2>

            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="mb-1 block font-medium">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className={inputClass}
                />
                {nameError && (
                  <p className="mt-1 text-sm text-red-600">
                    {nameError}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="mb-1 block font-medium">
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  autoComplete="tel"
                  maxLength={10}
                  className={inputClass}
                />
                {phoneError && (
                  <p className="mt-1 text-sm text-red-600">
                    {phoneError}
                  </p>
                )}
              </div>

              {/* Street Address */}
              <div>
                <label htmlFor="address" className="mb-1 block font-medium">
                  Street Address
                </label>
                <input
                  id="address"
                  type="text"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Enter your street address"
                  autoComplete="street-address"
                  className={inputClass}
                />
                {addressError && (
                  <p className="mt-1 text-sm text-red-600">
                    {addressError}
                  </p>
                )}
              </div>

              {/* City */}
              <div>
                <label htmlFor="city" className="mb-1 block font-medium">
                  City
                </label>
                <input
                  id="city"
                  type="text"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="Enter city"
                  autoComplete="address-level2"
                  className={inputClass}
                />
                {cityError && (
                  <p className="mt-1 text-sm text-red-600">
                    {cityError}
                  </p>
                )}
              </div>

              {/* State */}
              <div>
                <label htmlFor="state" className="mb-1 block font-medium">
                  State
                </label>
                <input
                  id="state"
                  type="text"
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                  placeholder="Enter state"
                  autoComplete="address-level1"
                  className={inputClass}
                />
                {stateError && (
                  <p className="mt-1 text-sm text-red-600">
                    {stateError}
                  </p>
                )}
              </div>

              {/* PIN Code */}
              <div>
                <label htmlFor="pinCode" className="mb-1 block font-medium">
                  PIN Code
                </label>
                <input
                  id="pinCode"
                  type="text"
                  value={pinCode}
                  onChange={(event) => setPinCode(event.target.value)}
                  placeholder="Enter 6-digit PIN code"
                  inputMode="numeric"
                  maxLength={6}
                  autoComplete="postal-code"
                  className={inputClass}
                />
                {pinCodeError && (
                  <p className="mt-1 text-sm text-red-600">
                    {pinCodeError}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-lg bg-yellow-400 px-4 py-3 font-semibold hover:bg-yellow-500"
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
                  <p className="font-medium">{item.name}</p>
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
              <span>₹{subtotal.toLocaleString("en-IN")}</span>
            </div>

            <div className="mt-2 flex justify-between">
              <span>Delivery</span>
              <span className="text-green-600">Free</span>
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