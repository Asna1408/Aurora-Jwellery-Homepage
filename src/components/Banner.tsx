import { motion } from "framer-motion";

const Banner = () => {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{ once: true }}
          className="
          rounded-[40px]
          bg-[#1b1b1b]
          text-white
          p-16
          text-center
          "
        >
          <span
            className="
            uppercase
            tracking-[5px]
            text-[#c9a227]
            text-sm
            "
          >
            Limited Edition
          </span>

          <h2
            className="
            text-6xl
            mt-6
            "
          >
            Crafted For
            <br />
            Modern Royalty
          </h2>

          <p
            className="
            max-w-2xl
            mx-auto
            mt-6
            text-gray-300
            "
          >
            Discover exclusive pieces
            handcrafted by master artisans
            using ethically sourced diamonds.
          </p>

          <button
            className="
            mt-10
            bg-[#c9a227]
            text-black
            px-8
            py-4
            rounded-full
            font-semibold
            "
          >
            Explore Collection
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;