
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
  "Today's Deals",
  "Customer Service",
  "Registry",
  "Gift Cards",
  "Sell",
];

function SecondaryNavbar() {
  return (
    <nav className="bg-[#232f3e] text-white">
      <div className="flex items-center gap-5 overflow-x-auto px-4 py-2">

        <button className="flex shrink-0 items-center gap-1 border border-transparent px-2 py-1 hover:border-white">
          <Menu size={20} />
          <span className="text-sm font-bold">All</span>
        </button>

        {navItems.map((item) => (
          <button
            key={item}
            className="shrink-0 border border-transparent px-2 py-1 text-sm hover:border-white"
          >
            {item}
          </button>
        ))}

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link to="/form" className="hover:underline">
            Sign in
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default SecondaryNavbar;
