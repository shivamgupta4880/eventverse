import AppProvider from "@/components/ui/AppProvider";
import MotionProvider from "@/components/ui/MotionProvider";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/sections/Hero";
import FeaturedEvents from "@/components/sections/FeaturedEvents";
import Categories from "@/components/sections/Categories";
import Organizers from "@/components/sections/Organizers";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import StatsTestimonials from "@/components/sections/StatsTestimonials";
import { Cta, Footer } from "@/components/sections/CtaFooter";

export default function Home() {
  return (
    <MotionProvider>
      <AppProvider>
        <SmoothScroll />
        <Navbar />
        <main id="main">
          <Hero />
          <FeaturedEvents />
          <Categories />
          <Organizers />
          <Pricing />
          <StatsTestimonials />
          <Faq />
          <Cta />
        </main>
        <Footer />
      </AppProvider>
    </MotionProvider>
  );
}
