import * as React from "react"

import { cn } from "@/lib/utils"
import { ClaudeIcon } from "@/components/icons/claude"
import { Stepper, type StepperProps } from "@/components/ui/stepper"
import { TopBarAction, type TopBarActionType } from "@/components/ui/top-bar-action"

/**
 * top-bar — Figma component 1713:231 (page "Components").
 * "שורה עליונה: 3 מקומות קבועים. ימין: חזרה / סגירה / ביטול / ריק.
 *  מרכז: פס השלבים, תמיד באמצע (x=180). שמאל: עיגול Claude או מקום ריק בגודל 44."
 *
 * Figma Boolean `showClaude`           -> prop `showClaude`
 * Nested Stepper instance (`current`)  -> prop `current`
 * Nested top-bar-action (`type`)       -> prop `action`, its click -> `onAction`
 */
type TopBarProps = React.ComponentProps<"header"> & {
  /** Figma Boolean property `showClaude` */
  showClaude?: boolean
  /** The `current` of the nested Stepper */
  current?: StepperProps["current"]
  /** The `type` of the nested top-bar-action (right slot) */
  action?: TopBarActionType
  onAction?: () => void
}

function TopBar({
  showClaude = true,
  current = "2",
  action = "back",
  onAction,
  className,
  ...props
}: TopBarProps) {
  return (
    <header
      data-slot="top-bar"
      className={cn("flex w-full items-center px-4", className)}
      {...props}
    >
      {/* Three fixed slots. The two side slots are equal-width (flex-1),
          so the Stepper pill is always exactly in the middle (x = 180 in Figma). */}

      {/* Right (RTL start): top-bar-action, 44 */}
      <div className="flex flex-1 justify-start">
        <TopBarAction type={action} onClick={onAction} />
      </div>

      {/* Center: Stepper */}
      <Stepper current={current} className="shrink-0" />

      {/* Left (RTL end): the Claude mark, 44, raised on the background, no border */}
      <div className="flex flex-1 justify-end">
        {showClaude ? (
          <span
            aria-label="Claude"
            role="img"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-claude shadow-raise [&_svg]:block [&_svg]:size-4.5"
          >
            <ClaudeIcon />
          </span>
        ) : (
          <span aria-hidden="true" className="block size-11 shrink-0" />
        )}
      </div>
    </header>
  )
}

export { TopBar }
export type { TopBarProps }
