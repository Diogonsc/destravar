import { cn } from "@/lib/utils"

type VideoCardProps = {
  videoId: string
  /** Segundo em que o embed começa (equivalente a `t=` no link do YouTube). */
  startSeconds?: number
  title?: string
  className?: string
}

export function VideoCard({
  videoId,
  startSeconds,
  title,
  className,
}: VideoCardProps) {
  const params = new URLSearchParams({ rel: "0", modestbranding: "1" })
  if (startSeconds != null && startSeconds > 0) {
    params.set("start", String(Math.floor(startSeconds)))
  }
  const src = `https://www.youtube.com/embed/${videoId}?${params.toString()}`

  return (
    <figure
      className={cn(
        "relative w-full overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgba(255,92,0,0.25),0_0_48px_-12px_rgba(255,92,0,0.55)] ring-1 ring-landing-orange/30",
        className
      )}
    >
      {title ? (
        <figcaption className="sr-only">{title}</figcaption>
      ) : null}
      <div className="aspect-video w-full bg-landing-navy">
        <iframe
          title={title ?? "Vídeo do curso Destravar"}
          src={src}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </figure>
  )
}
