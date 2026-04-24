import { LandingCtaButton } from "@/components/LandingCtaButton"
import { PageContainer } from "@/components/PageContainer"
import { howItWorksSteps } from "@/lib/landing-data"

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-heading"
      className="bg-white py-24 sm:py-28 lg:py-32"
    >
      <PageContainer className="max-w-3xl">
        <h2
          id="how-heading"
          className="mb-14 text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-tight text-landing-navy sm:mb-16 sm:text-4xl md:text-5xl"
        >
          Como funciona na{" "}
          <span className="font-playfair-display normal-case text-4xl lowercase italic text-landing-orange sm:text-5xl">
            prática
          </span>
        </h2>
        <ol className="space-y-10 sm:space-y-12" role="list">
          {howItWorksSteps.map((row) => (
            <li key={row.step} className="flex gap-5 sm:gap-8">
              <span
                className="font-display text-4xl font-bold leading-none text-landing-orange sm:text-5xl"
                aria-hidden
              >
                {row.step}
              </span>
              <div className="min-w-0 border-l-2 border-landing-orange/25 pl-5 sm:pl-8">
                <h3 className="font-manrope text-xl font-bold text-landing-navy sm:text-2xl">
                  {row.title}
                </h3>
                <p className="mt-2 font-manrope text-base leading-relaxed text-landing-navy/80">
                  {row.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex flex-col items-center border-t border-landing-navy/10 pt-12 sm:mt-16 sm:pt-14">
          <LandingCtaButton href="#oferta">
            Quero destravar meu inglês
          </LandingCtaButton>
          <p className="mt-3 text-center font-manrope text-sm text-muted-foreground">
            Acesso imediato · 7 dias de garantia
          </p>
        </div>
      </PageContainer>
    </section>
  )
}
