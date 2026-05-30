import HeroCalculatorSection from '@/components/landing/HeroCalculatorSection';
import BeforeAfterSlider from '@/components/landing/BeforeAfterSlider';
import ServicesGrid from '@/components/landing/ServicesGrid';
import TrustBlock from '@/components/landing/TrustBlock';

export default function NewHomePage() {
  return (
    <main>
      <HeroCalculatorSection />
      <ServicesGrid />
      <BeforeAfterSlider />
      <TrustBlock />
    </main>
  );
}
