import { cn } from "@/lib/utils"

export type TextTestimonialCardProps = {
  initials: string
  avatarClassName: string
  fullName: string
  city: string
  profession: string
  badge: string
  quote: string
  highlight?: string
  className?: string
}

function QuoteBody({ text, highlight }: { text: string; highlight?: string }) {
  if (!highlight) {
    return (
      <p className="font-manrope text-sm leading-relaxed text-landing-navy sm:text-[0.9375rem]">
        {text}
      </p>
    )
  }
  const parts = text.split(new RegExp(`(${highlight})`, "gi"))
  return (
    <p className="font-manrope text-sm leading-relaxed text-landing-navy sm:text-[0.9375rem]">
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

export function TextTestimonialCard({
  initials,
  avatarClassName,
  fullName,
  city,
  profession,
  badge,
  quote,
  highlight,
  className,
}: TextTestimonialCardProps) {
  return (
    <figure
      className={cn(
        "flex min-w-0 flex-col rounded-2xl border border-landing-navy/15 bg-white p-5 shadow-sm transition duration-200 ease-out break-words",
        "hover:border-landing-orange hover:shadow-md",
        className
      )}
    >
      <div className="flex gap-4">
        <div
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-inner",
            avatarClassName
          )}
          aria-hidden
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <figcaption className="font-manrope text-sm font-bold text-landing-navy">
            {fullName}
          </figcaption>
          <p className="mt-0.5 font-manrope text-xs font-medium text-landing-navy/85">
            {city} · {profession}
          </p>
          <p
            className="mt-2 text-xs tracking-wide text-landing-orange"
            aria-label="Avaliação 5 de 5"
          >
            ★★★★★
          </p>
        </div>
      </div>
      <p className="mt-3 inline-flex w-fit rounded-full bg-landing-orange/10 px-3 py-1 font-manrope text-xs font-semibold text-landing-orange">
        {badge}
      </p>
      <blockquote className="mt-4 min-h-[3.5rem] border-t border-landing-navy/10 pt-4">
        <QuoteBody text={quote} highlight={highlight} />
      </blockquote>
    </figure>
  )
}
