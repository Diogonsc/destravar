import { LandingCtaButton } from "@/components/LandingCtaButton"
import { PageContainer } from "@/components/PageContainer"
import { LANDING_CHECKOUT_LINK } from "@/lib/landing-data"

export function CTASection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="bg-landing-navy py-16 sm:py-24 lg:py-28"
    >
      <PageContainer className="flex flex-col items-center text-center">
        <h2
          id="final-cta-heading"
          className="max-w-3xl text-pretty font-manrope text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          Chega de travar quando precisa falar.{" "}
          <span className="text-landing-orange">
            Dá o próximo passo hoje mesmo.
          </span>
        </h2>
        <p className="mt-6 max-w-xl font-manrope text-base leading-relaxed text-white/85 sm:mt-8 sm:text-lg">
          Acesso na hora, caminho claro e 7 dias pra você ver se encaixa na sua
          vida — sem drama, sem enrolação.
        </p>
        <LandingCtaButton
          {...LANDING_CHECKOUT_LINK}
          className="mt-10 w-full max-w-none sm:mt-12 sm:max-w-md"
        >
          Quero parar de travar no inglês
        </LandingCtaButton>
      </PageContainer>
    </section>
  )
}
