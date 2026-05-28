import HeroSection from '@/components/landing/HeroSection'
import ServicesBento from '@/components/landing/ServicesBento'
import TrustBento from '@/components/landing/TrustBento'

export default function NewHomePage() {
  return (
    <main className="bg-slate-50">
      <HeroSection />
      <div className="container-custom py-16 md:py-24 space-y-24">
        <TrustBento />
        <ServicesBento />
      </div>
    </main>
  )
}
