
import {useState} from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Heart, ShoppingCart } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/hooks";
import { addToCart } from "../features/cartSlice";
import { addToWishlist,removeFromWishlist,} from "../features/wishlistSlice";
import { selectProductById } from "../features/productsSlice";

function ProductDetails() {
  const { id } = useParams();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pinCode, setPinCode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const product = useAppSelector((state) =>
  selectProductById(state, Number(id))
);

  const isWishlisted = useAppSelector((state) =>
    state.wishlist.items.some((item) => item.id === Number(id))
  );

  const cartQuantity = useAppSelector(
  (state) =>
    state.cart.items.find((item) => item.id === Number(id))?.quantity ?? 0
);

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-bold">Product not found!</h2>
        <Link to="/products" className="mt-4 inline-block text-blue-600">
          Back to Products
        </Link>
      </div>
    );
  }

  const remainingStock = Math.max(0, product.stock - cartQuantity);

  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  const handleBuyNow = () => {
    navigate("/checkout", {
      state: {
        buyNowItem: {
          ...product,
          quantity,
        },
      },
    });
  };
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);

  const formattedDeliveryDate = deliveryDate.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="min-h-screen bg-[#fafdfd] p-4 sm:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Back Navigation */}
        <Link
          to="/products"
          className="mb-5 inline-flex items-center gap-2 text-sm text-blue-700 hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 gap-8 rounded-xl bg-white p-5 shadow-sm md:grid-cols-[1fr_2fr_1fr] md:p-8">

         {/* Product Image Gallery */}
<div className="flex flex-col items-center gap-4 md:flex-row md:items-start">

  {/* Thumbnails */}
  <div className="flex gap-2 md:flex-col">
    {product.images.map((image, index) => (
      <button
        key={index}
        onClick={() => setSelectedImage(index)}
        className={`rounded-md border-2 p-1 ${
          selectedImage === index
            ? "border-blue-600"
            : "border-gray-200"
        }`}
      >
        <img
          src={`${import.meta.env.BASE_URL}${image.replace(/^\//, "")}`}
          alt={`${product.name} ${index + 1}`}
          loading="lazy"
  decoding="async"
          className="h-16 w-16 object-contain"
        />
      </button>
    ))}
  </div>

  {/* Main Image */}
  <div className="flex flex-1 items-center justify-center">
    <img
      src={`${import.meta.env.BASE_URL}${product.images[selectedImage].replace(/^\//, "")}`}
      alt={product.name}
      className="h-80 w-full object-contain transition duration-300 hover:scale-105"
    />
  </div>

</div>
          {/* Product Information */}
          <div>
            <h1 className="text-2xl font-semibold leading-relaxed text-gray-900">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-blue-700">
              Visit the Store
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="font-semibold text-gray-800">
                {product.rating}
              </span>

              <Star
                size={18}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-sm text-blue-700">
                Customer ratings
              </span>
            </div>

            <p className="mt-3 text-sm text-gray-600">
              Category: {product.category}
            </p>

            <hr className="my-5" />

            <p className="text-sm text-gray-500">Price:</p>

            <p className="mt-1 text-3xl font-bold text-gray-900">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="mt-3 text-sm text-gray-600">
              Inclusive of all applicable taxes.
            </p>

            <hr className="my-5" />

            <h3 className="font-semibold text-gray-900">
              About this product
            </h3>

            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
              <li>Quality product</li>
              <li>Available for online purchase</li>
              <li>Easy shopping experience</li>
            </ul>

            {/* Wishlist */}
            <button
              onClick={handleWishlist}
              className="mt-6 flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-red-500"
            >
              <Heart
                size={20}
                className={
                  isWishlisted
                    ? "fill-red-500 text-red-500"
                    : ""
                }
              />

              {isWishlisted
                ? "Remove from Wishlist"
                : "Add to Wishlist"}
            </button>
          </div>

          {/* Purchase Card */}
          <div className="h-fit rounded-lg border border-gray-200 p-5 shadow-sm">

            <p className="text-2xl font-bold text-gray-900">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            <p className="mt-4 text-sm text-gray-600">
              FREE delivery on eligible orders.
            </p>

            <p
              className={`mt-4 font-semibold ${remainingStock > 0 ? "text-green-700" : "text-red-600"
                }`}
            >
              {remainingStock > 0
                ? `${remainingStock} units available`
                : "Out of Stock"}
            </p>

            <div className="mt-4 flex items-center gap-3">
              <label htmlFor="quantity" className="text-sm font-medium">
                Quantity:
              </label>

              <select
                id="quantity"
                value={Math.min(quantity, remainingStock)}
                disabled={remainingStock === 0}
                onChange={(event) => setQuantity(Number(event.target.value))}
                className="rounded-md border border-white bg-white px-3 py-2"
              >
                  {Array.from(
                  { length: Math.min(remainingStock, 10) },
                  (_, index) => (
                    <option key={index + 1} value={index + 1}>
                      {index + 1}
                    </option>
                  )
                )}
              </select>
            </div>

            <p className="mt-2 text-sm text-gray-600">
              Sold by Amazon-style Store
            </p>

            <button
              disabled={remainingStock === 0}
              onClick={() =>
                dispatch(
                  addToCart({
                    product,
                    quantity,
                  })
                )
              }
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#ffd814] py-2.5 font-medium text-gray-900 transition hover:bg-[#f7ca00] disabled:cursor-not-allowed disabled:opacity-50 
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
            >
              <ShoppingCart size={18} />
              Add to Cart
            </button>

            <button
              disabled={remainingStock === 0}
              onClick={handleBuyNow}
              className="mt-3 w-full rounded-full bg-[#ffa41c] py-2.5 font-medium text-gray-900 hover:bg-[#fa8900] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Buy Now
            </button>

            <div className="mt-4 rounded-lg border border-gray-200 p-3">
              <p className="text-sm font-semibold text-green-700">
                FREE delivery
              </p>

              <p className="mt-1 text-sm text-gray-700">
                Get it by{" "}
                <span className="font-semibold">
                  {formattedDeliveryDate}
                </span>
              </p>
            </div>

            <div className="mt-4 border-t pt-4">
              <label className="text-sm font-semibold">
                Check delivery availability
              </label>

              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => {
                    setPinCode(e.target.value.replace(/\D/g, ""));
                    setDeliveryMessage("");
                  }}
                  placeholder="Enter PIN code"
                  className="w-full rounded-md border px-3 py-2 text-sm"
                />

                <button
                  onClick={() => {
                    if (/^[1-9][0-9]{5}$/.test(pinCode)) {
                      setDeliveryMessage("Delivery is available for this PIN code.");
                    } else {
                      setDeliveryMessage("Please enter a valid 6-digit PIN code.");
                    }
                  }}
                  className="rounded-md bg-yellow-400 px-4 py-2 text-sm font-semibold hover:bg-yellow-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Check
                </button>
              </div>

              {deliveryMessage && (
                <p className="mt-2 text-sm text-blue-700">
                  {deliveryMessage}
                </p>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
