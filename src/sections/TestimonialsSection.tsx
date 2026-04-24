import { PageContainer } from "@/components/PageContainer"
import { TestimonialCard } from "@/components/TestimonialCard"
import { landingStats, testimonialEntries } from "@/lib/landing-data"
import { toYoutubeVideoId } from "@/lib/youtube"

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="bg-white py-16 sm:py-24 lg:py-28"
    >
      <PageContainer>
        <h2
          id="testimonials-heading"
          className="mb-4 text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-tight text-landing-navy sm:text-4xl md:text-5xl"
        >
          Mais de{" "}
          <span className="font-display text-landing-orange">1.000</span>{" "}
          histórias reais
        </h2>
        <p className="mx-auto mb-10 max-w-2xl text-pretty text-center font-manrope text-base leading-relaxed text-landing-navy/75 sm:mb-12 sm:text-lg">
          Números e voz de quem já passou por isso — direto, do jeito que a
          gente fala com a turma.
        </p>

        <div className="mb-12 grid grid-cols-2 gap-3 sm:mb-14 sm:gap-4 md:grid-cols-4 md:gap-6">
          {landingStats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-0 rounded-2xl border border-landing-navy/10 bg-landing-surface/80 px-3 py-4 text-center shadow-sm sm:px-4 sm:py-5"
            >
              <p className="font-display text-xl font-bold text-landing-navy sm:text-2xl md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 break-words font-manrope text-[0.7rem] font-semibold leading-tight text-landing-navy sm:text-xs md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mb-6 text-center font-manrope text-lg font-bold text-landing-navy sm:mb-8 sm:text-xl">
          Veja o que os alunos estão dizendo
        </p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {testimonialEntries.map((entry) => (
            <TestimonialCard
              key={entry.youtube}
              videoId={toYoutubeVideoId(entry.youtube)}
              title={entry.title}
              quote={entry.quote}
            />
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
