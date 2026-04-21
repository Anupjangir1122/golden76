import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsGrid from "@/components/StatsGrid";
import ServicesSection from "@/components/ServicesSection";
import ProcessSection from "@/components/ProcessSection";
import EditorialContent from "@/components/EditorialContent";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <Navbar />
      <HeroSection />
      <StatsGrid />
      <ServicesSection />
      <ProcessSection />
      <EditorialContent />
      <GallerySection />
      <TestimonialsSection />
      <ContactForm />
      <Footer />
    </main>
  );
}
