import { motion } from "framer-motion";
import { testimonials } from "../data/Testimonials";

const Testimonials = () => {
  return (
    <section className="py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[4px] text-[#c9a227]">
            Testimonials
          </span>

          <h2 className="text-5xl mt-4">
            Loved By Thousands
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="
                bg-white
                rounded-[30px]
                p-8
                shadow-sm
              "
            >
              <p className="text-gray-600 leading-relaxed">
                "{item.review}"
              </p>

              <h3 className="mt-6 text-xl">
                {item.name}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;