import {
  Heart,
  Search,
  ShoppingBag,
  Menu,
} from "lucide-react";

import { useState } from "react";
import MobileMenu from "./MobileMenu";

const Navbar = () => {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      <header
        className="
        sticky
        top-0
        z-40
        backdrop-blur-xl
        bg-[#f8f4ee]/90
        border-b
        border-[#e6dfd3]
      "
      >
        <div
          className="
          max-w-7xl
          mx-auto
          px-6
          h-20
          flex
          items-center
          justify-between
        "
        >
          <h1
            className="
            text-4xl
            font-semibold
            tracking-wide
          "
          >
            AURORA
          </h1>

          <nav className="hidden lg:flex gap-10">
            <a href="#">Home</a>
            <a href="#">Collections</a>
            <a href="#">Our Story</a>
            <a href="#">Contact</a>
          </nav>

          <div className="hidden lg:flex gap-5">
            <Search />
            <Heart />
            <ShoppingBag />
          </div>

          <button
            className="lg:hidden"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </header>

      <MobileMenu
        open={open}
        setOpen={setOpen}
      />
    </>
  );
};

export default Navbar;