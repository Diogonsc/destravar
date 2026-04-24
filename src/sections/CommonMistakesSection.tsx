import {
  Brain,
  CalendarDays,
  Globe2,
  MessageCircleWarning,
  Shuffle,
  Tv,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/PageContainer"
import { commonMistakes } from "@/lib/landing-data"

const mistakeIcons = {
  tv: Tv,
  brain: Brain,
  message: MessageCircleWarning,
  calendar: CalendarDays,
  globe: Globe2,
  shuffle: Shuffle,
} as const

export function CommonMistakesSection() {
  return (
    <section
      aria-labelledby="mistakes-heading"
      className="bg-white py-16 sm:py-24 lg:py-28"
    >
      <PageContainer>
        <h2
          id="mistakes-heading"
          className="mx-auto mb-4 max-w-3xl text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-tight text-landing-navy sm:text-4xl"
        >
          Isso aqui é você?
        </h2>
        <p className="mx-auto mb-14 max-w-2xl text-center font-manrope text-base leading-relaxed text-landing-navy/80 sm:mb-16 sm:text-lg">
          Se bateu com alguma linha abaixo, você não tá sozinho — a maioria
          passa por isso antes de destravar de verdade.
        </p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {commonMistakes.map((item) => {
            const Icon = mistakeIcons[item.icon]
            return (
              <Card
                key={item.title}
                className="border-landing-navy/10 bg-landing-surface/50 py-0 shadow-sm transition duration-200 ease-out hover:-translate-y-0.5 hover:border-landing-navy/20 hover:shadow-md hover:shadow-landing-navy/10"
              >
                <CardContent className="flex flex-col gap-4 p-6 sm:p-7">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-landing-orange/10 text-landing-orange">
                    <Icon className="size-5 shrink-0" aria-hidden />
                  </div>
                  <h3 className="font-manrope text-lg font-bold leading-snug text-landing-navy">
                    {item.title}
                  </h3>
                  <p className="font-manrope text-sm leading-relaxed text-landing-navy/75 sm:text-[0.9375rem]">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}
