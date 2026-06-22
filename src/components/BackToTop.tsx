import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

const BackToTop = () => {
  const [show, setShow] =
    useState(false);

  useEffect(() => {
    const scroll = () =>
      setShow(window.scrollY > 500);

    window.addEventListener("scroll", scroll);

    return () =>
      window.removeEventListener(
        "scroll",
        scroll
      );
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className="
      fixed
      bottom-8
      right-8
      bg-[#c9a227]
      text-black
      p-4
      rounded-full
      shadow-xl
      z-50
      "
    >
      <ChevronUp />
    </button>
  );
};

export default BackToTop;