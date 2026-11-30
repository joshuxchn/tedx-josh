import { Header } from "@/components/header";
import { HeroSection } from "@/components/sections/hero-section";
import { FeaturedProductsSection } from "@/components/sections/featured-products-section";
import { EditorialSection } from "@/components/sections/editorial-section";
import { SalonSection } from "@/components/sections/salon-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { JoinSection } from "@/components/sections/join-section";
import { FooterSection } from "@/components/sections/footer-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <SalonSection />
      <EditorialSection />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <JoinSection />
      <FooterSection />
    </main>
  );
}
