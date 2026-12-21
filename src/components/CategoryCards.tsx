
const categories = [
  {
    title: "Electronics",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500",
  },
  {
    title: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
  },
  {
    title: "Home & Kitchen",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=500",
  },
  {
    title: "Books",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500",
  },
];

function CategoryCards() {
  return (
    <section className="bg-[#e3e6e6] p-4 sm:p-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div
            key={category.title}
            className="bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              {category.title}
            </h2>

            <img
              src={category.image}
              alt={category.title}
              className="h-52 w-full object-cover"
            />

            <p className="mt-4 cursor-pointer text-sm text-blue-700 hover:text-orange-600">
              See more
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CategoryCards;
