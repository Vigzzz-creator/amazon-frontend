import { Link } from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";
import { useState } from "react";

function Checkout() {
    const cartItems = useAppSelector((state) => state.cart.items);

    const subtotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("");
    const [pinCode, setPinCode] = useState("");

    return (
        <main className="mx-auto max-w-4xl p-4">
            <Link to="/cart" className="text-sm text-blue-700 hover:underline">
                Back to cart
            </Link>

            <h1 className="mt-4 text-2xl font-bold">Checkout</h1>

            <section className="mt-4 rounded-lg border p-4">
                <h2 className="text-lg font-semibold">Order summary</h2>

                {cartItems.length === 0 ? (
                    <p className="mt-2">Your cart is empty.</p>
                ) : (
                    <>
                        {cartItems.map((item) => (
                            <div key={item.id} className="mt-3 flex justify-between gap-4">
                                <span>{item.name} × {item.quantity}</span>
                                <span>₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                            </div>
                        ))}

                        <p className="mt-4 border-t pt-3 font-bold">
                            Subtotal: ₹{subtotal.toLocaleString("en-IN")}
                        </p>
                    </>
                )}
            </section>

            <section className="mt-4 rounded-lg border p-4">
                <h2 className="text-lg font-semibold">Shipping address</h2>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <label htmlFor="fullName">Full Name</label>

                    <input
                        id="fullName"
                        type="text"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        placeholder="Enter your full name"
                    />

                    <label className="flex flex-col gap-1 text-sm">
                        Phone number
                        <input
                            id="phone"
                            type="tel"
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            placeholder="Enter phone number"
                            autoComplete="tel"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm sm:col-span-2">
                        Street address
                        <input
                            id="address"
                            type="text"
                            value={address}
                            onChange={(event) => setAddress(event.target.value)}
                            placeholder="Enter your street address"
                            autoComplete="street-address"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm">
                        City
                        <input
                            id="city"
                            type="text"
                            value={city}
                            onChange={(event) => setCity(event.target.value)}
                            placeholder="Enter city"
                            autoComplete="address-level2"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm">
                        State
                        <input
                            id="state"
                            type="text"
                            value={state}
                            onChange={(event) => setState(event.target.value)}
                            placeholder="Enter state"
                            autoComplete="address-level1"
                        />
                    </label>

                    <label className="flex flex-col gap-1 text-sm">
                        PIN code
                        <input
                            id="pinCode"
                            type="text"
                            value={pinCode}
                            onChange={(event) => setPinCode(event.target.value)}
                            placeholder="Enter PIN code"
                            inputMode="numeric"
                            maxLength={6}
                            autoComplete="postal-code"
                        />
                    </label>
                </div>
            </section>
        </main>
    );
}

export default Checkout;