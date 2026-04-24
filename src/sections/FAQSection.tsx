import { Shield } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PageContainer } from "@/components/PageContainer"
import { faqItems } from "@/lib/landing-data"

export function FAQSection() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-landing-surface py-24 sm:py-28 lg:py-32"
    >
      <PageContainer className="max-w-3xl">
        <h2
          id="faq-heading"
          className="mb-10 text-center font-manrope text-3xl font-extrabold uppercase leading-tight tracking-tight text-landing-navy sm:mb-12 sm:text-4xl"
        >
          Perguntas{" "}
          <span className="font-playfair-display normal-case text-4xl lowercase italic text-landing-orange sm:text-5xl">
            frequentes
          </span>
        </h2>

        <div className="mb-10 flex gap-4 rounded-2xl border border-landing-navy/10 bg-white p-5 shadow-sm sm:p-6">
          <Shield
            className="mt-0.5 size-10 shrink-0 text-landing-orange"
            aria-hidden
          />
          <div>
            <p className="font-manrope text-base font-bold text-landing-navy">
              7 dias de garantia total
            </p>
            <p className="mt-1 font-manrope text-sm leading-relaxed text-muted-foreground sm:text-base">
              Comprou, entrou, testou. Se não for pra você, você não fica
              preso: seguimos o combinado dentro do prazo legal.
            </p>
          </div>
        </div>

        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-landing-navy/10 bg-white px-2 shadow-md sm:px-4"
        >
          {faqItems.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`faq-${i}`}
              className="border-landing-navy/10 px-2 sm:px-3"
            >
              <AccordionTrigger className="py-4 font-manrope text-base font-semibold text-landing-navy hover:no-underline sm:text-lg">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-4 font-manrope text-sm leading-relaxed text-muted-foreground sm:text-base">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </PageContainer>
    </section>
  )
}
