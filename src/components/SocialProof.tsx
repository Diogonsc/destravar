import { cn } from "@/lib/utils"

type SocialProofProps = {
  className?: string
  /** Texto principal (ex.: contagem de alunos). */
  headline: string
  /** Linha secundária opcional. */
  subline?: string
}

export function SocialProof({
  className,
  headline,
  subline,
}: SocialProofProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-landing-navy/10 bg-landing-surface/80 px-5 py-4 text-center backdrop-blur-sm sm:px-6",
        className
      )}
    >
      <p className="font-manrope text-base font-bold text-landing-navy sm:text-lg">
        {headline}
      </p>
      {subline ? (
        <p className="mt-1 font-manrope text-sm text-muted-foreground">
          {subline}
        </p>
      ) : null}
    </div>
  )
}
