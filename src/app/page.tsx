import AboutSection from "@/components/home/AboutSection";
import AccommodationShowcase from "@/components/home/AccommodationShowcase";
import Hero from "@/components/home/Hero";
import SocialFooter from "@/components/home/SocialFooter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <AccommodationShowcase />
      <SocialFooter />
    </>
  );
}
