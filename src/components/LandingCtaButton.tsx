import type { ReactNode } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const landingCtaClassName =
  "h-14 w-full max-w-md rounded-2xl bg-landing-orange font-manrope text-base font-semibold text-white shadow-lg shadow-landing-orange/40 transition duration-200 hover:scale-[1.02] hover:bg-landing-orange hover:shadow-xl hover:shadow-landing-orange/45 active:scale-[0.99] sm:h-[3.75rem] sm:text-lg"

type LandingCtaButtonProps = {
  href: string
  children: ReactNode
  className?: string
}

export function LandingCtaButton({
  href,
  children,
  className,
}: LandingCtaButtonProps) {
  return (
    <Button asChild size="lg" className={cn(landingCtaClassName, className)}>
      <a href={href}>{children}</a>
    </Button>
  )
}
