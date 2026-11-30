import * as React from "react"

import { cn } from "@/lib/utils"
import { CheckIcon } from "@/components/icons/check"

/**
 * Stepper — Figma component set 1699:180 (page "Components").
 *
 * Figma Variant `current` (1 | 2 | 3) -> prop `current`
 * Steps (RTL, right to left): בריף · השראות · החלטה
 */
const steps = ["בריף", "השראות", "החלטה"] as const

type StepperProps = React.ComponentProps<"ol"> & {
  /** Figma Variant property `current` */
  current?: "1" | "2" | "3"
}

function Stepper({ current = "1", className, ...props }: StepperProps) {
  const currentIndex = Number(current) - 1

  return (
    <ol
      data-slot="stepper"
      aria-label="שלבי הפרויקט"
      className={cn(
        "flex items-center gap-1 rounded-full border border-(length:--stroke-default) border-border bg-card p-2 drop-shadow-soft",
        className
      )}
      {...props}
    >
      {steps.map((label, i) => {
        const status = i < currentIndex ? "done" : i === currentIndex ? "current" : "upcoming"

        return (
          <li
            key={label}
            data-status={status}
            aria-current={status === "current" ? "step" : undefined}
            className="flex items-center gap-1 whitespace-nowrap"
          >
            {status === "done" ? (
              // "סימן · הושלם": 14.4px check icon in a 22px slot (14.4/22 = 36/55)
              <span className="flex size-5.5 items-center justify-center text-foreground [&_svg]:size-36/55">
                <CheckIcon />
              </span>
            ) : (
              // "מספר": the step number in a 22px circle
              <span
                className={cn(
                  "flex size-5.5 items-center justify-center rounded-full text-body-sm",
                  status === "current"
                    ? "border-(length:--stroke-selected) border-ring bg-card text-foreground"
                    : "border-(length:--stroke-default) border-border bg-muted text-muted-foreground"
                )}
              >
                {i + 1}
              </span>
            )}
            <span
              className={cn(
                status === "current" && "text-heading-md text-foreground",
                status === "done" && "text-body-md text-foreground",
                status === "upcoming" && "text-body-md text-muted-foreground"
              )}
            >
              {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

export { Stepper }
export type { StepperProps }
