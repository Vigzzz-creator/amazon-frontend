import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import {selectCurrentOrder} from "../features/orderSlice";
import{ clearCurrentOrder } from "../features/orderSlice";
import { useEffect } from "react";
import { clearCart } from "../features/cartSlice";

function OrderConfirmation() {
  const order = useAppSelector(selectCurrentOrder);

  const dispatch = useAppDispatch();

  useEffect(() => {
  dispatch(clearCart());
}, [dispatch]);

  if (!order) {
    return (
      <div className="p-6 text-center">
        <p>No order found.</p>

        <Link to="/products" className="text-blue-600">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3">
          <CheckCircle size={40} className="text-green-600" />

          <h1 className="text-2xl font-bold text-green-600">
            Order placed successfully!
          </h1>
        </div>

        <p className="mt-4 text-gray-600">
          Thank you for shopping with us.
        </p>

        <p className="mt-4 font-semibold">
          Order ID: {order.orderId}
        </p>

        <h2 className="mt-6 text-xl font-bold">
          Ordered Products
        </h2>

        {order.items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between border-b py-3"
          >
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-gray-500">
                Quantity: {item.quantity}
              </p>
            </div>

            <p>₹{item.price * item.quantity}</p>
          </div>
        ))}

        <h2 className="mt-6 text-xl font-bold">
          Shipping Address
        </h2>

        <div className="mt-2 text-gray-700">
          <p>{order.shipping.fullName}</p>
          <p>{order.shipping.phone}</p>
          <p>{order.shipping.address}</p>
          <p>
            {order.shipping.city}, {order.shipping.state}
          </p>
          <p>{order.shipping.pinCode}</p>
        </div>

        <p className="mt-6 text-xl font-bold">
          Total: ₹{order.total}
        </p>

        <Link onClick={() => dispatch(clearCurrentOrder())}
          to="/products"
          className="inline-block mt-6 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded-lg"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;