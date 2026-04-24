import { PageContainer } from "@/components/PageContainer"
import { earlyTestimonialQuotes } from "@/lib/landing-data"

export function EarlySocialProofSection() {
  return (
    <section
      aria-labelledby="early-social-heading"
      className="border-y border-landing-navy/10 bg-white py-16 sm:py-20 lg:py-24"
    >
      <PageContainer>
        <h2
          id="early-social-heading"
          className="mb-10 text-center font-manrope text-2xl font-bold text-landing-navy sm:mb-12 sm:text-3xl"
        >
          Quem já entrou, sente na pele a diferença
        </h2>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
          {earlyTestimonialQuotes.map((item, index) => (
            <figure
              key={`early-quote-${index}`}
              className="flex flex-col rounded-2xl border border-landing-navy/10 bg-landing-surface/60 p-6 text-left shadow-sm sm:p-8"
            >
              <blockquote className="flex-1">
                <p className="font-manrope text-base font-medium leading-relaxed text-landing-navy sm:text-lg">
                  {item.quote}
                </p>
              </blockquote>
              <figcaption className="mt-5 font-manrope text-sm font-semibold text-landing-orange">
                — {item.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center">
          <a
            href="#depoimentos"
            className="font-manrope text-sm font-semibold text-landing-navy underline-offset-4 transition duration-200 ease-out hover:text-landing-orange hover:underline"
          >
            Ver depoimentos em vídeo
          </a>
        </p>
      </PageContainer>
    </section>
  )
}
