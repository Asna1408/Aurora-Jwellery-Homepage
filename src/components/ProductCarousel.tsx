import { motion } from "framer-motion";

const sliderImages = [
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200",
  "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=1200",
  "https://images.unsplash.com/photo-1611107683227-e9060eccd846?q=80&w=1200",
  "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=1200",
];

const ProductSlider = () => {
  return (
    <section className="overflow-hidden py-20">
      <motion.div
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="flex gap-8 w-max"
      >
        {[...sliderImages, ...sliderImages].map(
          (img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className="
              h-[450px]
              w-[350px]
              object-cover
              rounded-[30px]
              "
            />
          )
        )}
      </motion.div>
    </section>
  );
};

export default ProductSlider;