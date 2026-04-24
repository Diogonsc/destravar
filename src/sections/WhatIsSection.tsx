import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageContainer } from "@/components/PageContainer"

export function WhatIsSection() {
  return (
    <section
      aria-labelledby="what-heading"
      className="bg-landing-surface py-16 sm:py-24 lg:py-28"
    >
      <PageContainer>
        <Card className="mx-auto max-w-3xl border-landing-navy/10 py-0 shadow-xl shadow-landing-navy/10 ring-1 ring-black/5">
          <CardHeader className="px-6 pb-2 pt-10 sm:px-10 sm:pt-12">
            <CardTitle
              id="what-heading"
              className="text-center font-manrope text-2xl font-bold leading-tight text-landing-navy sm:text-3xl md:text-4xl"
            >
              O que é o{" "}
              <span className="font-display text-landing-orange tracking-wide">
                DESTRAVAR
              </span>
              ?
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-8 px-6 pb-10 font-manrope text-base leading-relaxed text-landing-navy/85 sm:px-10 sm:pb-12 sm:text-lg">
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-landing-navy sm:text-xl">
                O que é, na lata
              </h3>
              <p>
                É inglês com aulas gravadas, jogos e exercícios num caminho que
                te tira do &quot;vou estudar um dia&quot; e te coloca no{" "}
                <strong>fazer todo dia</strong>, com o próximo passo sempre
                claro.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-landing-navy sm:text-xl">
                Pra quem é
              </h3>
              <p>
                Pra quem <strong>entende mas trava na hora de falar</strong>, tem
                vergonha de errar na frente de gente ou já tentou um monte de
                coisa e ainda se sente preso. Vale pra quem tá começando e pra
                quem já sabe um pouco mas não segura conversa.
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-landing-navy sm:text-xl">
                Por que vale a pena
              </h3>
              <p>
                Porque te empurra pra <strong>fala de verdade</strong>, com
                treino curto que dá pra manter — você repete o que importa,
                ganha coragem aos poucos e sente diferença na vida real, sem
                teoria demais.
              </p>
            </div>
          </CardContent>
        </Card>
      </PageContainer>
    </section>
  )
}
