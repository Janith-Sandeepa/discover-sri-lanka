import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import HeroSection from '@/components/sections/hero-section';
import DestinationsSection from '@/components/sections/destinations-section';
import ExperiencesSection from '@/components/sections/experiences-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import StatsSection from '@/components/sections/stats-section';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <DestinationsSection />
      <ExperiencesSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
