
import { Search, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { Link , useNavigate} from "react-router-dom";
import { useAppSelector } from "../hooks/hooks";

function Navbar() {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  // Get total cart quantity
  const cartCount = useAppSelector((state) =>
    state.cart.items.reduce(
      (total, item) => total + item.quantity,
      0
    )
  );

  // Get wishlist count
  const wishlistCount = useAppSelector(
    (state) => state.wishlist.items.length
  );

 function handleSearch(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  if (searchTerm.trim()) {
    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
  }
}
  return (
    <header className="bg-[#131921] text-white">
      <div className="flex min-h-16 items-center gap-3 px-3 py-2">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 cursor-pointer rounded-sm border border-transparent px-2 py-1 hover:border-white"
        >
          <p className="text-2xl font-bold tracking-tight">
            amazon<span className="text-orange-400">.</span>
          </p>
        </Link>

        {/* Delivery */}
        <div className="hidden shrink-0 cursor-pointer rounded-sm border border-transparent px-2 py-1 hover:border-white sm:block">
          <p className="text-xs text-gray-300">Deliver to</p>
          <p className="text-sm font-bold">India</p>
        </div>

        {/* Products */}
<Link
  to="/products"
  className="shrink-0 rounded-sm border border-transparent px-2 py-2 text-sm font-bold hover:border-white"
>
  Products
</Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="flex h-10 min-w-0 flex-1 overflow-hidden rounded-md focus-within:ring-2 focus-within:ring-orange-400"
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
            onChange={(event) => setSearchTerm(event.target.value)}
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

        {/* Language */}
        <button className="hidden shrink-0 rounded-sm border border-transparent px-2 py-2 text-sm font-bold hover:border-white md:block">
          EN
        </button>

        {/* Account */}
        <button className="hidden shrink-0 rounded-sm border border-transparent px-2 py-1 text-left hover:border-white md:block">
          <p className="text-xs">Hello, sign in</p>
          <p className="text-sm font-bold">Account & Lists</p>
        </button>

        {/* Orders */}
        <button className="hidden shrink-0 rounded-sm border border-transparent px-2 py-1 text-left hover:border-white lg:block">
          <p className="text-xs">Returns</p>
          <p className="text-sm font-bold">& Orders</p>
        </button>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          aria-label="Open wishlist"
          className="flex shrink-0 items-center gap-1 rounded-sm border border-transparent px-2 py-2 hover:border-white"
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
          className="flex shrink-0 items-center gap-1 rounded-sm border border-transparent px-2 py-2 font-bold hover:border-white"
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
