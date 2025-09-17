import MainLayout from '@/components/layout/MainLayout/MainLayout';
import HeroSection from '@/components/sections/HeroSection/HeroSection';
import MetricsSection from '@/components/sections/MetricsSection/MetricsSection';
import AboutSection from '@/components/sections/AboutSection/AboutSection';
import ProgramsSection from '@/components/sections/ProgramsSection/ProgramsSection';
import TeamSection from '@/components/sections/TeamSection/TeamSection';
import InvestSection from '@/components/sections/InvestSection/InvestSection';
import ContactSection from '@/components/sections/ContactSection/ContactSection';

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <MetricsSection />
      <AboutSection />
      <ProgramsSection />
      <TeamSection />
      <InvestSection />
      <ContactSection />
    </MainLayout>
  );
}