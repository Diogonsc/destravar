import { Check } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/PageContainer"
import { whyNotBarriers } from "@/lib/landing-data"

export function WhyNotEnglishSection() {
  return (
    <section
      aria-labelledby="why-not-heading"
      className="bg-landing-surface py-16 sm:py-24 lg:py-28"
    >
      <PageContainer>
        <h2
          id="why-not-heading"
          className="mx-auto mb-5 max-w-3xl text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-tight text-landing-navy sm:text-4xl md:text-5xl"
        >
          O problema não é você
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-center font-manrope text-lg font-semibold leading-snug text-landing-orange sm:mb-12 sm:text-xl">
          É o método que você usou até hoje.
        </p>
        <p className="mx-auto mb-14 max-w-2xl text-center font-manrope text-base leading-relaxed text-landing-navy/85 sm:mb-16 sm:text-lg">
          Ninguém te culpa por travar. O que te travou foi falta de treino de
          fala de verdade, de rotina que dure e de alguém te puxar com clareza —
          não falta de inteligência.
        </p>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
          {whyNotBarriers.map((item) => (
            <Card
              key={item.title}
              className="border-landing-navy/10 bg-white py-0 shadow-md transition duration-200 ease-out hover:-translate-y-0.5 hover:border-landing-navy/20 hover:shadow-lg hover:shadow-landing-navy/10"
            >
              <CardContent className="flex gap-4 p-6 sm:p-7">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-landing-orange text-white shadow-md shadow-landing-orange/25">
                  <Check className="size-5" strokeWidth={2.5} aria-hidden />
                </span>
                <div className="min-w-0 space-y-2">
                  <h3 className="font-manrope text-lg font-bold leading-snug text-landing-navy">
                    {item.title}
                  </h3>
                  <p className="font-manrope text-sm leading-relaxed text-landing-navy/75 sm:text-[0.9375rem]">
                    {item.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
