import { Check, Shield } from "lucide-react"

import { LandingCtaButton } from "@/components/LandingCtaButton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { LANDING_CHECKOUT_LINK, pricingIncludes } from "@/lib/landing-data"

type PricingCardProps = {
  className?: string
}

export function PricingCard({ className = "w-full max-w-2xl" }: PricingCardProps) {
  return (
    <Card className={cn("relative mx-auto overflow-hidden border-2 border-landing-orange/30 py-0 shadow-2xl shadow-landing-navy/20 ring-2 ring-landing-navy/10", className)}>
      <div
        className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-landing-orange via-amber-400 to-landing-orange"
        aria-hidden
      />
      <CardHeader className="space-y-4 px-5 pb-6 pt-8 text-center sm:px-10 sm:pt-12 md:px-12">
        <div className="space-y-1">
          <p className="font-manrope text-xs font-bold uppercase tracking-[0.2em] text-landing-orange">
            Oferta por tempo limitado
          </p>
          <p className="font-manrope text-sm font-semibold text-landing-navy">
            Garante sua vaga enquanto essa condição tá valendo.
          </p>
        </div>
        <p className="font-manrope text-2xl font-bold uppercase tracking-tight text-landing-navy sm:text-3xl">
          Invista agora na sua{" "}
          <span className="font-playfair-display normal-case text-3xl lowercase italic text-landing-orange sm:text-4xl">
            liberdade
          </span>
        </p>
        <div className="space-y-1">
          <p className="font-display text-3xl font-bold tracking-tight text-landing-navy max-md:text-[1.65rem] sm:text-4xl md:text-5xl">
            12x de R$&nbsp;71,00
          </p>
          <p className="font-manrope text-sm font-medium text-landing-navy/75">
            ou R$&nbsp;697,00 à vista no pix/cartão
          </p>
        </div>
        <p className="font-manrope text-sm font-semibold text-landing-navy">
          Menos de R$8 por dia durante os 90 dias do programa
        </p>
        <div className="mx-auto flex w-full max-w-xl items-start gap-3 rounded-xl border border-landing-navy/10 bg-landing-surface px-4 py-3 text-left text-sm leading-relaxed text-landing-navy max-md:p-4 sm:px-5 sm:py-4 sm:text-base">
          <Shield
            className="mt-0.5 size-5 shrink-0 text-landing-orange"
            aria-hidden
          />
          <span>
            <strong className="font-semibold">7 dias de garantia total.</strong>{" "}
            Você entra, testa com calma e decide se faz sentido pra você.
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 px-5 pb-8 sm:px-10 sm:pb-12 md:px-12">
        <ul className="mx-auto w-full max-w-xl space-y-3.5 text-left" role="list">
          {pricingIncludes.map((line) => (
            <li key={line} className="flex gap-3 font-manrope text-sm leading-relaxed text-landing-navy sm:text-base">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-landing-orange/15 text-landing-orange">
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-3 border-t border-landing-navy/10 pt-6">
          <LandingCtaButton
            {...LANDING_CHECKOUT_LINK}
            className="max-w-md max-md:max-w-none sm:max-w-lg"
          >
            Quero minha vaga agora
          </LandingCtaButton>
          <p className="text-center text-xs leading-relaxed text-landing-navy/75">
            Pagamento seguro · acesso na hora · suporte ao aluno
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
