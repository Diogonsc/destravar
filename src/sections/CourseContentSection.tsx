import { FeatureCard } from "@/components/FeatureCard"
import { PageContainer } from "@/components/PageContainer"
import { courseFeatures } from "@/lib/landing-data"

export function CourseContentSection() {
  return (
    <section
      aria-labelledby="course-heading"
      className="bg-landing-navy py-16 sm:py-24 lg:py-28"
    >
      <PageContainer>
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">
          <h2
            id="course-heading"
            className="font-manrope text-3xl font-extrabold uppercase leading-tight tracking-wide text-white sm:text-4xl md:text-5xl"
          >
            Seu arsenal completo pra{" "}
            <span className="font-playfair-display normal-case text-4xl lowercase italic text-landing-orange sm:text-5xl">
              fluência
            </span>
          </h2>
          <p className="mt-5 font-manrope text-base leading-relaxed text-white/90 sm:text-lg">
            Aulas, jogos e exercícios num lugar só — pra você treinar com foco
            e parar de ficar pulando de coisa em coisa.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {courseFeatures.map((f) => (
            <FeatureCard
              key={f.headline}
              variant="course"
              badge={f.badge}
              headline={f.headline}
              description={f.description}
              icon={f.icon}
            />
          ))}
        </div>
      </PageContainer>
    </section>
  )
}
