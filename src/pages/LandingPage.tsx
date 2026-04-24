import { Footer } from "@/components/Footer"
import { BenefitsSection } from "@/sections/BenefitsSection"
import { CommonMistakesSection } from "@/sections/CommonMistakesSection"
import { CourseContentSection } from "@/sections/CourseContentSection"
import { CTASection } from "@/sections/CTASection"
import { EarlySocialProofSection } from "@/sections/EarlySocialProofSection"
import { FAQSection } from "@/sections/FAQSection"
import { HeroSection } from "@/sections/HeroSection"
import { HowItWorksSection } from "@/sections/HowItWorksSection"
import { MethodologySection } from "@/sections/MethodologySection"
import { PricingSection } from "@/sections/PricingSection"
import { SiteHeader } from "@/sections/SiteHeader"
import { TestimonialsSection } from "@/sections/TestimonialsSection"
import { WhatIsSection } from "@/sections/WhatIsSection"
import { WhyNotEnglishSection } from "@/sections/WhyNotEnglishSection"

export function LandingPage() {
  return (
    <div className="min-h-dvh overflow-x-hidden font-manrope antialiased">
      <SiteHeader />
      <main className="pb-20 md:pb-24">
        <HeroSection />
        <EarlySocialProofSection />
        <CommonMistakesSection />
        <WhyNotEnglishSection />
        <MethodologySection />
        <HowItWorksSection />
        <WhatIsSection />
        <CourseContentSection />
        <BenefitsSection />
        <PricingSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
