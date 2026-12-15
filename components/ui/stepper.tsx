import * as React from "react"

import { cn } from "@/lib/utils"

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
        // Fixed-size pill like Figma: 216 × 44, content centered, padding 8, gaps 4
        "flex h-11 w-54 items-center justify-center gap-1 rounded-full border border-(length:--stroke-default) border-border bg-card p-2 drop-shadow-soft",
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
            {/* A done step shows only its word (no check, no number) */}
            {status !== "done" && (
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
