import {lazy, Suspense} from "react";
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

const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Cart = lazy(() => import( "./pages/Cart"));
const Wishlist = lazy(() => import( "./pages/Wishlist"));
const SearchResults = lazy(() => import ("./pages/SearchResults"));
const Products = lazy(() => import( "./pages/Products"));
const Checkout = lazy(() => import( "./pages/Checkout"));
const OrderConfirmation = lazy(() => import( "./pages/OrderConfirmation"));
const MyOrders = lazy(() => import( "./pages/MyOrders"));
const SavedAddress = lazy(() => import( "./pages/SavedAddress"));
const Form = lazy(() => import("./pages/Form"));
import ErrorPage from "./pages/ErrorPage";
import Toast from "./components/Toast";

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

 function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-[#131921]" />
    </div>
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
    {
      path: "/form",
      element: <Form />,
      errorElement: <ErrorPage />,
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
      <Toast />
    </Suspense>
  );
}

export default App;