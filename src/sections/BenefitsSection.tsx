import { Check } from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/PageContainer"
import { benefitItems } from "@/lib/landing-data"

export function BenefitsSection() {
  return (
    <section
      aria-labelledby="benefits-heading"
      className="bg-landing-surface py-24 sm:py-28 lg:py-32"
    >
      <PageContainer>
        <h2
          id="benefits-heading"
          className="mx-auto mb-14 max-w-4xl text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-tight text-landing-navy sm:mb-16 sm:text-4xl md:text-5xl"
        >
          O que muda na sua vida depois de{" "}
          <br />
          <span className="font-display text-landing-orange">90 dias</span>
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {benefitItems.map((item, index) => (
            <Card
              key={`benefit-${index}`}
              className="border-landing-navy/10 bg-white py-0 shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <CardContent className="flex gap-4 p-6 sm:p-7">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-landing-orange text-white shadow-md shadow-landing-orange/25">
                  <Check className="size-5" strokeWidth={2.5} aria-hidden />
                </span>
                <p className="font-manrope text-base leading-relaxed text-landing-navy/90 sm:leading-relaxed">
                  {item.before}
                  <strong className="font-bold text-landing-navy">
                    {item.bold}
                  </strong>
                  {item.after}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
