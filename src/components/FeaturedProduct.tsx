import { collections } from "../data/FeaturedCollection";

export default function FeaturedCollections() {
  return (
    <section className="bg-[#faf8f5] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-amber-700">
            Featured
          </p>

          <h2 className="font-serif text-5xl text-gray-900">
            Curated Collections
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {collections.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-[40px]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-[650px] w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/30" />

              <div className="absolute bottom-10 left-10 text-white">
                <h3 className="mb-4 font-serif text-4xl">
                  {item.title}
                </h3>

                <button className="rounded-full bg-white px-8 py-3 text-black transition hover:bg-amber-600 hover:text-white">
                  Explore
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}