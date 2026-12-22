
import HeroSection from "../components/home/HeroSection";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import BestSellers from "../components/home/BestSellers";
import PromoBanner from "../components/home/PromoBanner";
import Newsletter from "../components/home/Newsletter";

function Home() {
  return (
    <>
      <HeroSection />
      <Categories />
      <FeaturedProducts />
      <BestSellers />
      <PromoBanner />
      <Newsletter />
    </>
  );
}

export default Home;
