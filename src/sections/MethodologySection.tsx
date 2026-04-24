import { Card, CardContent } from "@/components/ui/card"
import { PageContainer } from "@/components/PageContainer"
import { cn } from "@/lib/utils"
import { methodologyPillars } from "@/lib/landing-data"

const accentBar: Record<(typeof methodologyPillars)[number]["accent"], string> =
  {
    orange: "bg-landing-orange",
    sky: "bg-sky-600",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  }

export function MethodologySection() {
  return (
    <section
      aria-labelledby="method-heading"
      className="bg-landing-navy py-24 sm:py-28 lg:py-32"
    >
      <PageContainer>
        <h2
          id="method-heading"
          className="mx-auto mb-14 max-w-4xl text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:mb-16 sm:text-4xl md:text-5xl"
        >
          O que o Destravar faz{" "}
          <span className="font-display text-landing-orange">por você</span>
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center font-manrope text-base leading-relaxed text-white/80 sm:mb-14 sm:text-lg">
          Você para de só “saber de cor” e começa a{" "}
          <strong className="font-semibold text-white">usar o inglês</strong> no
          dia a dia — com passos curtos, repetidos e no rumo certo, sem te
          enrolar.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {methodologyPillars.map((pillar) => (
            <Card
              key={pillar.title}
              className="border-white/10 bg-white/6 py-0 text-white shadow-none ring-1 ring-white/10 transition duration-300 hover:-translate-y-0.5 hover:bg-white/9"
            >
              <CardContent className="flex flex-col items-center gap-4 p-6 text-center sm:p-7">
                <div
                  className={cn(
                    "h-1.5 w-16 shrink-0 rounded-full shadow-md",
                    accentBar[pillar.accent]
                  )}
                  aria-hidden
                />
                <h3 className="font-manrope text-lg font-bold leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75 sm:text-[0.9375rem]">
                  {pillar.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
