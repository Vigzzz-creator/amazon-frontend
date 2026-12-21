import {useState} from "react";
import { Link, useSearchParams } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/productCard";

function SearchResults() {
  const [searchParams] = useSearchParams();


  // Get search text from the URL
  const searchTerm = searchParams.get("q") || "";
    const [sortOption, setSortOption] = useState("default");
    const [selectedCategory , setSelectedCategory] = useState("all");
 
  // Filter products based on search text
  const filteredProducts = products.filter((product) => {
  const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.trim().toLowerCase());

  const matchesCategory =
    selectedCategory === "all" ||
    product.category === selectedCategory;

  return matchesSearch && matchesCategory;
});
  const sortedProducts = [...filteredProducts].sort((a, b) => {
  if (sortOption === "low-to-high") {
    return a.price - b.price;
  }

  if (sortOption === "high-to-low") {
    return b.price - a.price;
  }

  if (sortOption === "rating") {
    return b.rating - a.rating;
  }

  return 0;
});

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Search Heading */}
        <div className="mb-6 rounded-lg bg-white p-5 shadow-sm">
  <h1 className="text-xl font-bold text-gray-900">
    Search Results
  </h1>

  <p className="mt-2 text-sm text-gray-600">
    Results for: <span className="font-semibold">"{searchTerm}"</span>
  </p>

  <p className="mt-1 text-sm text-gray-500">
    {filteredProducts.length} products found
  </p>

  <select
    value={sortOption}
    onChange={(event) => setSortOption(event.target.value)}
    className="mt-4 rounded-md border border-gray-300 bg-white p-2 text-sm"
  >
    <option value="default">Sort By: Featured</option>
    <option value="low-to-high">Price: Low to High</option>
    <option value="high-to-low">Price: High to Low</option>
    <option value="rating">Customer Rating</option>
  </select>

  <select
  value={selectedCategory}
  onChange={(event) => setSelectedCategory(event.target.value)}
  className="mt-4 ml-3 rounded-md border border-gray-300 bg-white p-2 text-sm"
>
  <option value="all">All Categories</option>
  <option value="Electronics">Electronics</option>
  <option value="Fashion">Fashion</option>
  <option value="Home & Kitchen">Home & Kitchen</option>
  <option value="Books">Books</option>
</select>
</div>
        {/* Product Results */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* No Products Found */
          <div className="rounded-lg bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              No products found
            </h2>

            <p className="mt-2 text-gray-500">
              Sorry, we couldn't find any products matching "{searchTerm}".
            </p>

            <Link
              to="/"
              className="mt-5 inline-block rounded-full bg-[#ffd814] px-6 py-2 font-medium hover:bg-[#f7ca00]"
            >
              Continue Shopping
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default SearchResults;
