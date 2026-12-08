import { getAllPosts } from "@/lib/blog";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ValueSection } from "@/components/sections/ValueSection";
import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <>
      <HeroSection />
      <AboutIntroSection />
      <ServicesSection />
      <ValueSection />
      <BenefitsSection />
      <TestimonialsSection />
      <BlogSection posts={posts} />
      <ContactSection />
      <CtaBannerSection />
    </>
  );
}
