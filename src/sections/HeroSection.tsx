import { LandingCtaButton } from "@/components/LandingCtaButton"
import { PageContainer } from "@/components/PageContainer"
import { SocialProof } from "@/components/SocialProof"
import { VideoCard } from "@/components/VideoCard"
import { LANDING_CHECKOUT_LINK, LANDING_YOUTUBE } from "@/lib/landing-data"

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="bg-gradient-to-b from-white via-white to-landing-surface/50 pb-20 pt-12 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20"
    >
      <PageContainer className="flex flex-col items-center text-center">
        <h1
          id="hero-heading"
          className="max-w-4xl text-pretty font-manrope text-3xl font-extrabold leading-[1.2] tracking-tight text-landing-navy sm:text-4xl md:text-5xl lg:text-[2.75rem] lg:leading-[1.15]"
        >
          Você não fala inglês porque aprendeu do jeito errado{" "}
          <span className="text-landing-orange">
            — destrave de vez em até 90 dias
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-pretty font-manrope text-base font-medium leading-relaxed text-landing-navy/90 sm:mt-10 sm:text-lg">
          Um método prático e direto, focado em conversação real, feito pra quem
          entende inglês mas trava na hora de falar
        </p>

        <div className="mt-10 flex w-full max-w-lg flex-col items-center gap-3 sm:mt-12">
          <LandingCtaButton
            {...LANDING_CHECKOUT_LINK}
            className="max-w-none w-full sm:max-w-md"
          >
            Quero destravar meu inglês
          </LandingCtaButton>
          <p className="font-manrope text-xs leading-relaxed text-landing-navy/70 sm:text-sm">
            Pagamento seguro · acesso imediato · 7 dias de garantia
          </p>
        </div>

        <SocialProof
          className="mt-8 w-full max-w-lg sm:mt-10"
          headline="+1.000 alunos já destravaram o inglês"
        />

        <div className="mt-12 w-full max-w-3xl space-y-3 sm:mt-14">
          <h2 className="text-center font-manrope text-lg font-bold text-landing-navy sm:text-xl">
            Assista como funciona o método na prática
          </h2>
          <VideoCard
            videoId={LANDING_YOUTUBE.hero}
            startSeconds={LANDING_YOUTUBE.heroStartSeconds}
            title="Como funciona o Destravar na prática"
          />
          <p className="hero-vsl-urgency mx-auto max-w-xl text-center font-manrope text-[13px] font-semibold leading-snug text-landing-orange">
            🔥 Assista até o final — revelamos o método completo nos últimos 3
            minutos
          </p>
        </div>
      </PageContainer>
    </section>
  )
}
