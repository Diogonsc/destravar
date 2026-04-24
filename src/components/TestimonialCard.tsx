import { Play } from "lucide-react"

import { cn } from "@/lib/utils"

type TestimonialCardProps = {
  videoId: string
  title: string
  quote?: string
  className?: string
}

export function TestimonialCard({
  videoId,
  title,
  quote,
  className,
}: TestimonialCardProps) {
  const href = `https://www.youtube.com/watch?v=${videoId}`
  const thumb = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`

  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-landing-navy/10 bg-white shadow-md shadow-landing-navy/5 ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-landing-navy/10",
        className
      )}
    >
      {quote ? (
        <blockquote className="border-b border-landing-navy/10 bg-landing-surface px-4 py-4 sm:px-5 sm:py-5">
          <p className="text-center font-manrope text-sm font-medium leading-relaxed text-landing-navy sm:text-base">
            {quote}
          </p>
        </blockquote>
      ) : null}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-video overflow-hidden"
      >
        <img
          src={thumb}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="sr-only">{title} — abrir no YouTube</span>
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-landing-navy/85 via-landing-navy/20 to-transparent"
          aria-hidden
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center rounded-full bg-landing-orange text-white shadow-lg transition group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-landing-orange/40 sm:size-[4.5rem]">
            <Play className="ml-1 size-8 fill-current" aria-hidden />
          </span>
        </span>
        <span className="absolute bottom-3 left-3 right-3 font-manrope text-sm font-semibold text-white drop-shadow-md">
          {title}
        </span>
      </a>
    </div>
  )
}
