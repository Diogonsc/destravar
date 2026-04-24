import {
  Clock,
  Ear,
  Gamepad2,
  Mic,
  PenLine,
  Play,
  Puzzle,
  Timer,
  Users,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"

const problemIcons = {
  mic: Mic,
  ear: Ear,
  clock: Clock,
  users: Users,
  puzzle: Puzzle,
} as const

const courseIcons = {
  play: Play,
  gamepad: Gamepad2,
  pen: PenLine,
  timer: Timer,
} as const

type ProblemIconKey = keyof typeof problemIcons
type CourseIconKey = keyof typeof courseIcons

type FeatureCardProblemProps = {
  variant: "problem"
  title: string
  description: string
  icon: ProblemIconKey
  className?: string
}

type FeatureCardCourseProps = {
  variant: "course"
  badge: string
  headline: string
  description: string
  icon: CourseIconKey
  className?: string
}

export type FeatureCardProps = FeatureCardProblemProps | FeatureCardCourseProps

export function FeatureCard(props: FeatureCardProps) {
  if (props.variant === "problem") {
    const Icon = problemIcons[props.icon]
    return (
      <Card
        className={cn(
          "border-white/10 bg-white/6 py-0 text-white shadow-none ring-white/10 transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/9 hover:shadow-lg hover:shadow-black/20",
          props.className
        )}
      >
        <CardContent className="flex gap-4 p-5 sm:p-6">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-landing-orange text-white shadow-md shadow-landing-orange/20">
            <Icon className="size-5" aria-hidden />
          </div>
          <div className="min-w-0 space-y-2">
            <h3 className="font-manrope text-base font-semibold leading-snug tracking-tight text-white sm:text-lg">
              {props.title}
            </h3>
            <p className="text-sm leading-relaxed text-white/90 sm:text-[0.9375rem]">
              {props.description}
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const Icon = courseIcons[props.icon]
  return (
    <Card
      className={cn(
        "border-white/10 bg-white/6 py-0 text-white shadow-none ring-white/10 transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/9 hover:shadow-lg hover:shadow-black/20",
        props.className
      )}
    >
      <CardContent className="flex flex-col items-center gap-3 p-7 text-center sm:gap-4 sm:p-8">
        <div className="flex size-14 items-center justify-center rounded-full bg-landing-orange text-white shadow-lg shadow-landing-orange/30">
          <Icon className="size-7" aria-hidden />
        </div>
        <span className="rounded-full bg-white/10 px-3 py-1 font-manrope text-xs font-bold tracking-wide text-landing-orange">
          {props.badge}
        </span>
        <p className="font-manrope text-lg font-bold leading-snug text-white sm:text-xl">
          {props.headline}
        </p>
        <p className="max-w-[17rem] text-sm leading-relaxed text-white/90 sm:text-[0.9375rem]">
          {props.description}
        </p>
      </CardContent>
    </Card>
  )
}
