import { motion } from "framer-motion";

const Home = () => {
  return (
    <section
      className="
      min-h-[90vh]
      flex
      items-center
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-20
        grid
        lg:grid-cols-2
        gap-16
        items-center
      "
      >
        <motion.div
          initial={{
            opacity: 0,
            x: -50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <span
            className="
            uppercase
            tracking-[5px]
            text-[#c9a227]
            text-sm
          "
          >
            New Collection 2026
          </span>

          <h1
            className="
            text-6xl
            lg:text-8xl
            leading-none
            mt-6
          "
          >
            Timeless
            <br />
            Elegance
          </h1>

          <p
            className="
            mt-8
            text-lg
            text-gray-600
            max-w-xl
          "
          >
            Discover handcrafted jewelry
            designed to celebrate your
            individuality and elegance.
          </p>

          <div className="flex gap-4 mt-10">
            <button
              className="
              bg-[#1b1b1b]
              text-white
              px-8
              py-4
              rounded-full
              hover:opacity-90
            "
            >
              Shop Collection
            </button>

            <button
              className="
              border
              border-[#c9a227]
              px-8
              py-4
              rounded-full
            "
            >
              Explore More
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            x: 50,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200"
            alt="Jewelry"
            className="
            rounded-[40px]
            shadow-2xl
            w-full
            h-[700px]
            object-cover
            "
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Home;