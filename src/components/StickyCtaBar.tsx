import { LandingCtaButton } from "@/components/LandingCtaButton"
import { PageContainer } from "@/components/PageContainer"

export function StickyCtaBar() {
  return (
    <div
      className="sticky-cta-bar pointer-events-none fixed inset-x-0 bottom-0 z-[60] pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      style={{
        boxShadow: "0 -4px 20px rgba(0,0,0,0.4)",
      }}
    >
      <div className="pointer-events-auto border-t border-white/10 bg-landing-navy/95 backdrop-blur-md">
        <PageContainer className="flex items-center justify-center gap-3 py-3 md:justify-end md:gap-4 md:py-3.5">
          <div className="flex w-full flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end md:w-auto md:gap-4">
            <span className="hidden text-center font-display text-2xl font-bold tracking-tight text-landing-orange md:block md:text-right">
              R$&nbsp;697
            </span>
            <LandingCtaButton
              href="#oferta"
              className="w-full max-w-none sm:max-w-md md:w-auto md:min-w-[220px]"
            >
              Quero destravar meu inglês
            </LandingCtaButton>
          </div>
        </PageContainer>
      </div>
    </div>
  )
}
