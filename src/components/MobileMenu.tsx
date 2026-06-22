import { X } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  open: boolean;
  setOpen: React.Dispatch<
    React.SetStateAction<boolean>
  >;
}

const MobileMenu = ({
  open,
  setOpen,
}: Props) => {
  if (!open) return null;

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      className="
      fixed
      top-0
      right-0
      h-screen
      w-[300px]
      bg-white
      z-50
      shadow-2xl
      "
    >
      <div className="p-6">
        <button
          onClick={() => setOpen(false)}
        >
          <X />
        </button>

        <div className="flex flex-col gap-8 mt-12 text-lg">
          <a href="#">Home</a>
          <a href="#">Collections</a>
          <a href="#">New Arrivals</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
      </div>
    </motion.div>
  );
};

export default MobileMenu;