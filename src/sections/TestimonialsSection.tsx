import { Star } from "lucide-react"

import { PageContainer } from "@/components/PageContainer"
import { TestimonialCard } from "@/components/TestimonialCard"
import {
  landingStats,
  testimonialEntries,
  writtenTestimonials,
} from "@/lib/landing-data"
import { toYoutubeVideoId } from "@/lib/youtube"

function HighlightedText({
  text,
  highlight,
}: {
  text: string
  highlight: string
}) {
  const parts = text.split(new RegExp(`(${highlight})`, "gi"))
  return (
    <p className="font-manrope text-sm leading-relaxed text-landing-navy/90 sm:text-[0.9375rem]">
      {parts.map((part, i) =>
        part.toLowerCase() === highlight.toLowerCase() ? (
          <strong key={i} className="font-bold text-landing-orange">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </p>
  )
}

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-heading"
      className="bg-white py-24 sm:py-28 lg:py-32"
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
        <p className="mx-auto mb-12 max-w-2xl text-center font-manrope text-base leading-relaxed text-muted-foreground sm:mb-14 sm:text-lg">
          Números e voz de quem já passou por isso — direto, do jeito que a
          gente fala com a turma.
        </p>

        <div className="mb-14 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6 lg:mb-16">
          {landingStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-landing-navy/10 bg-landing-surface/60 px-4 py-5 text-center shadow-sm"
            >
              <p className="font-display text-2xl font-bold text-landing-navy sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 font-manrope text-xs font-medium text-landing-navy/70 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <p className="mb-6 text-center font-manrope text-lg font-bold text-landing-navy sm:mb-8 sm:text-xl">
          Veja o que os alunos estão dizendo
        </p>
        <div className="mb-14 grid gap-5 sm:grid-cols-3 sm:gap-6 lg:mb-16">
          {writtenTestimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-landing-navy/10 bg-landing-surface/40 p-6 shadow-sm"
            >
              <div
                className="mb-3 flex gap-0.5 text-landing-orange"
                aria-label="5 de 5 estrelas"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-4 fill-current"
                    strokeWidth={0}
                    aria-hidden
                  />
                ))}
              </div>
              <blockquote className="flex-1">
                <HighlightedText text={t.text} highlight={t.highlight} />
              </blockquote>
              <figcaption className="mt-4 border-t border-landing-navy/10 pt-4 font-manrope text-sm">
                <span className="font-bold text-landing-navy">{t.name}</span>
                <span className="text-muted-foreground"> · {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mb-8 text-center font-manrope text-xl font-bold text-landing-navy sm:text-2xl">
          Depoimentos em vídeo
        </h3>
        <div className="grid gap-6 sm:grid-cols-2 lg:gap-8">
          {testimonialEntries.map((entry) => (
            <TestimonialCard
              key={entry.title}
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