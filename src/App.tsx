import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/Navbar";
import SecondaryNavbar from "./components/SecondaryNavbar";
import HeroBanner from "./components/HeroBanner";
import CategoryCards from "./components/CategoryCards";
import ProductCard from "./components/productCard";
import { useAppSelector } from "./hooks/hooks";
import { selectAllProducts } from "./features/productsSlice";
import { selectIsCartEmpty } from "./features/cartSlice";
import { selectCurrentOrder } from "./features/orderSlice";
import RouteGuard from "./components/RouteGuard";

import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import SearchResults from "./pages/SearchResults";
import Products from "./pages/Products";
import Checkout from "./pages/Checkout";
import OrderConfirmation from "./pages/OrderConfirmation";
import MyOrders from "./pages/MyOrders";
import SavedAddress from "./pages/SavedAddress";
import ErrorPage from "./pages/ErrorPage";

function HomePage() {
  const products = useAppSelector(selectAllProducts);

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <SecondaryNavbar />
      <HeroBanner />
      <CategoryCards />

      <section className="p-4 sm:p-6">
        <h2 className="mb-5 text-2xl font-bold text-gray-900">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

function CheckoutGuard() {
  const isCartEmpty = useAppSelector(selectIsCartEmpty);

  return (
    <RouteGuard isAllowed={!isCartEmpty} redirectTo="/cart">
      <Checkout />
    </RouteGuard>
  );
}

function OrderConfirmationGuard() {
  const currentOrder = useAppSelector(selectCurrentOrder);

  return (
    <RouteGuard isAllowed={Boolean(currentOrder)} redirectTo="/">
      <OrderConfirmation />
    </RouteGuard>
  );
}
const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomePage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/product/:id",
      element: <ProductDetails />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/cart",
      element: <Cart />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/wishlist",
      element: <Wishlist />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/search",
      element: <SearchResults />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/products",
      element: <Products />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/checkout",
      element: <CheckoutGuard />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/order-confirmation",
      element: <OrderConfirmationGuard />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/my-orders",
      element: <MyOrders />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/saved-address",
      element: <SavedAddress />,
      errorElement: <ErrorPage />,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;