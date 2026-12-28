import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";
import { selectAllProducts } from "../features/productsSlice";
import ProductCard from "../components/productCard";

const CATEGORIES = ["All", "Electronics", "Fashion", "Home & Kitchen", "Books"];

function Products() {
  const products = useAppSelector(selectAllProducts);
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") ?? "All";
  const sortOrder = searchParams.get("sort") ?? "default";

  const filteredProducts = useMemo(() => {
    let result = products;

    if (selectedCategory !== "All") {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (sortOrder === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortOrder === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, sortOrder]);

  const updateParam = (key: string, value: string, defaultValue: string) => {
    setSearchParams(
      (prev) => {
        if (value === defaultValue) {
          prev.delete(key);
        } else {
          prev.set(key, value);
        }
        return prev;
      },
      { replace: true }
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <div className="mx-auto max-w-6xl">
        {/* Filter & Sort Controls */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-white p-4 shadow-sm">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => updateParam("category", cat, "All")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  selectedCategory === cat
                    ? "bg-[#131921] text-white"
                    : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={sortOrder}
            onChange={(e) => updateParam("sort", e.target.value, "default")}
            className="rounded-md border border-gray-300 px-3 py-1.5 text-sm"
          >
            <option value="default">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;