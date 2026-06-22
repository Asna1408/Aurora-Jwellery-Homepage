import { Heart, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import { products } from "../data/product";

const ProductCard = () => {
  return (
    <section className="py-28 bg-[#faf8f3]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[4px] text-[#c9a227] text-sm">
            Best Sellers
          </span>

          <h2 className="text-5xl mt-4">
            Most Loved Pieces
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[28px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="
                  h-[420px]
                  w-full
                  object-cover
                  duration-700
                  group-hover:scale-110
                  "
                />

                <div
                  className="
                  absolute
                  top-5
                  right-5
                  flex
                  flex-col
                  gap-3
                  opacity-0
                  group-hover:opacity-100
                  duration-300
                  "
                >
                  <button className="bg-white p-3 rounded-full">
                    <Heart size={18} />
                  </button>

                  <button className="bg-white p-3 rounded-full">
                    <ShoppingBag size={18} />
                  </button>
                </div>
              </div>

              <h3 className="text-xl mt-5">
                {product.name}
              </h3>

              <p className="text-[#c9a227] mt-2">
                {product.price}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductCard;