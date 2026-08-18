
import Hero from "./components/Hero";
import Collections from "./components/Collections";
import FeaturedProducts from "./components/FeaturedProducts";
import BrandStory from "./components/BrandStory";
import NewArrivals from "./components/NewArrivals";
import Contact from "./components/Contact";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4F1EB] text-[#171714]">

      <Hero />
      <Collections />
      <FeaturedProducts />
      <BrandStory />
      <NewArrivals /> 
      <Contact />

    </main>
  );
}