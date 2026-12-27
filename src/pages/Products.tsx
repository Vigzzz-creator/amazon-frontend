
import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/productCard";

function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("default");

  // Filter products by category
  const filteredProducts = products.filter((product) => {
    return (
      selectedCategory === "all" ||
      product.category === selectedCategory
    );
  });

  // Sort filtered products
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
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <h1 className="mb-4 text-2xl font-bold text-gray-900">
          All Products
        </h1>

        {/* Product Count */}
        <p className="mb-4 text-sm text-gray-600">
          {filteredProducts.length} products found
        </p>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-3">

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(event) =>
              setSelectedCategory(event.target.value)
            }
            className="rounded-md border border-gray-300 bg-white p-3"
          >
            <option value="all">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Home & Kitchen">Home & Kitchen</option>
            <option value="Books">Books</option>
          </select>

          {/* Sorting */}
          <select
            value={sortOption}
            onChange={(event) =>
              setSortOption(event.target.value)
            }
            className="rounded-md border border-gray-300 bg-white p-3"
          >
            <option value="default">Sort By: Featured</option>
            <option value="low-to-high">Price: Low to High</option>
            <option value="high-to-low">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>

        </div>

        {/* Product Results */}
        {sortedProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sortedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-white p-10 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              No products found
            </h2>

            <p className="mt-2 text-gray-500">
              Try selecting another category.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default Products;
