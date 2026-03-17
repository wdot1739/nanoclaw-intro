import { HeroSection } from '@/components/HeroSection'
import { BotsGrid } from '@/components/BotsGrid'
import { FeaturesSection } from '@/components/FeaturesSection'
import { HowToUse } from '@/components/HowToUse'
import { FAQSection } from '@/components/FAQSection'
import { Footer } from '@/components/Footer'

export function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <BotsGrid />
      <FeaturesSection />
      <HowToUse />
      <FAQSection />
      <Footer />
    </div>
  )
}
