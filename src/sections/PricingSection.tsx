import { PricingCard } from "@/components/PricingCard"
import { PageContainer } from "@/components/PageContainer"

export function PricingSection() {
  return (
    <section
      id="oferta"
      aria-labelledby="pricing-heading"
      className="bg-gradient-to-b from-landing-surface via-white to-landing-surface py-24 sm:py-28 lg:py-32"
    >
      <PageContainer>
        <h2
          id="pricing-heading"
          className="mx-auto mb-12 max-w-3xl text-center font-manrope text-3xl font-extrabold uppercase tracking-tight text-landing-navy sm:mb-14 sm:text-4xl"
        >
          Entre agora e comece a destravar hoje
        </h2>
        <PricingCard ctaHref="#oferta" />
      </PageContainer>
    </section>
  )
}
