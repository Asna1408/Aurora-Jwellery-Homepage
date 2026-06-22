import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import Home from "./components/Home";
import TrustBar from "./components/TrustBar";
import FeaturedCollections from "./components/FeaturedProduct";
import Banner from "./components/Banner";
import ProductSlider from "./components/ProductCarousel";
import ProductCard from "./components/ProductCard";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <>
      <Navbar />
      <Home />
      <TrustBar />
      <Categories />
      <ProductCard />
      <FeaturedCollections />
      <Banner />
      <ProductSlider />
      <Testimonials />
      <Footer />
      <BackToTop />
    </>
  );
}
