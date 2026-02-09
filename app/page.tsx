import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import ParallaxBanner from "@/components/sections/ParllaxBanner"; // NOWE
import Cottages from "@/components/sections/Cottages";
import Footer from "@/components/Footer";
import { IoLogoWhatsapp } from "react-icons/io5";
import Navbar from "@/components/Navbar";
import Itinerary from "@/components/sections/Itinerary";
import AboutHost from "@/components/sections/AboutHost"; // NOWE
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/Faq";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AboutHost />
        <ParallaxBanner /> 
        <Cottages />
        <Itinerary />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
