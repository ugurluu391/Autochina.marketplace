import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Brands } from "@/components/sections/brands";
import { Categories } from "@/components/sections/categories";
import { Featured } from "@/components/sections/featured";
import { AiAssistant } from "@/components/sections/ai-assistant";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { Faq } from "@/components/sections/faq";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <AiAssistant />
        <Featured />
        <Categories />
        <Testimonials />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
