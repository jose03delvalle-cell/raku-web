import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStatement from "@/components/BrandStatement";
import Craftsmanship from "@/components/Craftsmanship";
import FeaturedCollection from "@/components/FeaturedCollection";
import VideoSection from "@/components/VideoSection";
import OurFiber from "@/components/OurFiber";
import OurArtisans from "@/components/OurArtisans";
import ProcessTimeline from "@/components/ProcessTimeline";
import QualityStandards from "@/components/QualityStandards";
import Catalog from "@/components/Catalog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <BrandStatement />
      <Craftsmanship />
      <FeaturedCollection />
      <VideoSection />
      <OurFiber />
      <OurArtisans />
      <ProcessTimeline />
      <QualityStandards />
      <Catalog />
      <Footer />
    </>
  );
}
