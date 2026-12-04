import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Products from "@/components/Products";
import Process from "@/components/Process";
import Sustainability from "@/components/Sustainability";
import ParallaxBanner from "@/components/ParallaxBanner";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import ScrollExtras from "@/components/ScrollExtras";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <ScrollExtras />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Products />
        <Process />
        <Sustainability />
        <ParallaxBanner />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
