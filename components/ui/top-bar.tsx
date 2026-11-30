import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronBackIcon } from "@/components/icons/chevron-back"
import { ClaudeIcon } from "@/components/icons/claude"
import { Stepper, type StepperProps } from "@/components/ui/stepper"

/**
 * top-bar — Figma component 1713:231 (page "Components").
 * "השורה העליונה: חזרה מימין, שלבים במרכז, עיגול Claude משמאל."
 *
 * Figma Boolean `showClaude`        -> prop `showClaude`
 * Nested Stepper instance (current) -> prop `current` (screens override it in Figma)
 * "back (44)" button                -> prop `onBack`
 */
type TopBarProps = React.ComponentProps<"header"> & {
  /** Figma Boolean property `showClaude` */
  showClaude?: boolean
  /** The `current` of the nested Stepper */
  current?: StepperProps["current"]
  onBack?: () => void
}

function TopBar({ showClaude = true, current = "2", onBack, className, ...props }: TopBarProps) {
  return (
    <header
      data-slot="top-bar"
      className={cn("flex w-full items-center justify-between px-4", className)}
      {...props}
    >
      {/* back (44) — on the right in RTL */}
      <button
        type="button"
        aria-label="חזרה"
        onClick={onBack}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground outline-none focus-visible:ring-(length:--stroke-focus) focus-visible:ring-ring [&_svg]:size-6"
      >
        <ChevronBackIcon />
      </button>

      <Stepper current={current} className="shrink-0" />

      {/* claude (44) — on the left in RTL */}
      <span className="flex size-11 shrink-0 items-center justify-center">
        {showClaude && (
          <span
            aria-label="Claude"
            role="img"
            className="flex size-8 items-center justify-center rounded-full border border-(length:--stroke-default) border-border bg-card text-claude [&_svg]:size-4.5"
          >
            <ClaudeIcon />
          </span>
        )}
      </span>
    </header>
  )
}

export { TopBar }
export type { TopBarProps }
