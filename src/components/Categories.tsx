import { categories } from "../data/categories";

export default function Categories() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-700">
            Categories
          </p>

          <h2 className="font-serif text-4xl text-gray-900">
            Shop By Category
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => (
            <div
              key={item.title}
              className="group cursor-pointer"
            >
              <div className="overflow-hidden rounded-3xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[350px] w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              <h3 className="mt-5 text-center text-xl font-medium text-gray-900">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}