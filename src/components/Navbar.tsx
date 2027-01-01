import { Search, ShoppingCart, Heart } from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";
import { selectCartTotalItems } from "../features/cartSlice";
import { selectAllProducts } from "../features/productsSlice";
import { useDebounce } from "../hooks/useDebounce";

function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const debouncedSearch = useDebounce(searchTerm, 300);
  const navigate = useNavigate();
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const products = useAppSelector(selectAllProducts);
  const cartCount = useAppSelector(selectCartTotalItems);
  const wishlistCount = useAppSelector((state) => state.wishlist.items.length);

  // Filter matching products using debounced search term (top 5 suggestions)
  const suggestions = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return [];

    return products
      .filter((product) => product.name.toLowerCase().includes(query))
      .slice(0, 5);
  }, [debouncedSearch, products]);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setShowDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Go to SearchResults page when pressing Enter or clicking Search button
  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;

    setShowDropdown(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
  }

  // Go straight to ProductDetails when clicking a suggestion
  function handleSelectSuggestion(productId: number | string) {
    setShowDropdown(false);
    setSearchTerm("");
    navigate(`/product/${productId}`);
  }

  return (
    <header className="bg-[#131921] text-white">
      <div className="flex min-h-16 items-center gap-3 px-3 py-2">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 cursor-pointer rounded-sm border border-transparent px-2 py-1 hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          <p className="text-2xl font-bold tracking-tight">
            amazon<span className="text-orange-400">.</span>
          </p>
        </Link>

        {/* Delivery */}
        <div className="hidden shrink-0 cursor-pointer rounded-sm border border-transparent px-2 py-1 hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 sm:block">
          <p className="text-xs text-gray-300">Deliver to</p>
          <p className="text-sm font-bold">India</p>
        </div>

        {/* Products */}
        <Link
          to="/products"
          className="shrink-0 rounded-sm border border-transparent px-2 py-2 text-sm font-bold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 "
        >
          Products
        </Link>

        {/* Search with Live Suggestions Dropdown */}
        <div ref={searchContainerRef} className="relative min-w-0 flex-1">
          <form
            onSubmit={handleSearch}
            className="flex h-10 w-full overflow-hidden rounded-md focus-within:ring-2 focus-within:ring-orange-400"
          >
            <select
              aria-label="Search category"
              className="hidden w-14 shrink-0 bg-gray-200 px-1 text-xs text-gray-800 sm:block"
              defaultValue="All"
            >
              <option>All</option>
              <option>Electronics</option>
              <option>Books</option>
              <option>Clothing</option>
            </select>

            <input
              type="search"
              aria-label="Search Amazon"
              placeholder="Search Amazon"
              value={searchTerm}
              onFocus={() => setShowDropdown(true)}
              onChange={(event) => {
                setSearchTerm(event.target.value);
                setShowDropdown(true);
              }}
              className="min-w-0 flex-1 bg-white px-3 text-sm text-gray-900 outline-none"
            />

            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 bg-[#febd69] px-4 text-xl text-gray-900 hover:bg-[#f3a847]"
            >
              <Search size={22} />
            </button>
          </form>

          {/* Suggestions Dropdown */}
          {showDropdown && debouncedSearch.trim() && (
            <ul
              role="listbox"
              aria-label="Search suggestions"
              className="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-y-auto rounded-md border border-gray-200 bg-white text-gray-900 shadow-lg"
            >
              {suggestions.length > 0 ? (
                suggestions.map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectSuggestion(product.id)}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm hover:bg-gray-100"
                    >
                      <Search size={16} className="shrink-0 text-gray-400" />
                      <span className="truncate font-medium">{product.name}</span>
                      <span className="ml-auto shrink-0 text-xs font-semibold text-gray-500">
                        ₹{product.price.toLocaleString("en-IN")}
                      </span>
                    </button>
                  </li>
                ))
              ) : (
                <li className="px-4 py-3 text-sm text-gray-500">
                  No matching products found
                </li>
              )}
            </ul>
          )}
        </div>

        {/* Language */}
        <button className="hidden shrink-0 rounded-sm border border-transparent px-2 py-2 text-sm font-bold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 md:block">
          EN
        </button>

        {/* Account */}
        <Link
          to="/form"
          className="hidden shrink-0 rounded-sm border border-transparent px-2 py-1 text-left hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 md:block"
        >
          <p className="text-xs">Hello, sign in</p>
          <p className="text-sm font-bold">Account & Lists</p>
        </Link>

        {/* Orders */}
        <Link to="/my-orders" className="text-white hover:underline">
          My Orders
        </Link>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          aria-label="Open wishlist"
          className="flex shrink-0 items-center gap-1 rounded-sm border border-transparent px-2 py-2 hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
        >
          <div className="relative">
            <Heart size={28} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-400 px-1 text-[10px] font-bold text-gray-900">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-sm font-bold">Wishlist</span>
        </Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="flex shrink-0 items-center gap-1 rounded-sm border border-transparent px-2 py-2 font-bold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 "
        >
          <div className="relative">
            <ShoppingCart size={40} />
            {cartCount > 0 && (
              <span className="absolute left-1/2 top-[8px] -translate-x-1/2 text-[15px] font-extrabold leading-none text-[#febd69]">
                {cartCount}
              </span>
            )}
          </div>
          <span>Cart</span>
        </Link>

      </div>
    </header>
  );
}

export default Navbar;