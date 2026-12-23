
import Navbar from "./components/Navbar";
import SecondaryNavbar from "./components/SecondaryNavbar";
import HeroBanner from "./components/HeroBanner";
import CategoryCards from "./components/CategoryCards";
import ProductCard from "./components/productCard";
import { products } from "./data/products";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import SearchResults from "./pages/SearchResults";
import Products from "./pages/products";
import Checkout from "./pages/checkout";
import OrderConfirmation from "./pages/orderConfirmation";
import MyOrders from "./pages/MyOrders";
import SavedAddress from "./pages/savedAddress";

function App() {
  return (
    <BrowserRouter basename= {import.meta.env.BASE_URL}>
      <Routes>
        <Route
          path="/"
          element={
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
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              </section>
            </div>
          }
        />

        <Route path="/product/:id"element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/products" element={<Products />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation"element={<OrderConfirmation />}/>
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/saved-address" element={<SavedAddress />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
