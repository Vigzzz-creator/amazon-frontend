import { Link } from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";
import { selectOrders, selectHasOrders } from "../features/orderSlice";

function MyOrders() {
  const orders = useAppSelector(selectOrders);
  const hasOrders = useAppSelector(selectHasOrders);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>

      {!hasOrders ? (
        <div className="text-center">
          <p className="text-gray-600">
            You haven't placed any orders yet.
          </p>
          <Link to="/products" className="text-blue-600">
            Continue Shopping
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div
            key={order.orderId}
            className="border rounded-lg p-5 mb-4"
          >
            <h2 className="font-semibold">
              Order ID: {order.orderId}
            </h2>

            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between py-2"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}

            <p className="font-bold mt-3">
              Total: ₹{order.total}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;