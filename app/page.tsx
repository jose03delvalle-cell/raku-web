import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStatement from "@/components/BrandStatement";
import Craftsmanship from "@/components/Craftsmanship";
import FeaturedCollection from "@/components/FeaturedCollection";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandStatement />
      <Craftsmanship />
      <FeaturedCollection />
    </>
  );
}