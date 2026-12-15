import * as React from "react"

/**
 * PhoneFrame — presentation wrapper for /showcase and /project (not a design-system component).
 *
 * On wide screens (Tailwind `sm`, 640px and up) the 360px page sits inside a phone-like
 * card, so the components read at true mobile scale. On phones it adds nothing.
 * The frame is a tall card and the page itself scrolls: no scroll inside the frame.
 * Tokens only: background, border, stroke-default, radius-2xl (36px), drop-shadow-soft.
 */
export function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div data-slot="phone-frame" className="flex w-full flex-1 items-start justify-center sm:py-10">
      {/* box-content: the 360px stays the screen; the 1px border sits outside it */}
      <div className="w-full sm:box-content sm:w-90 sm:overflow-clip sm:rounded-2xl sm:border-(length:--stroke-default) sm:border-border sm:bg-background sm:drop-shadow-soft">
        {children}
      </div>
    </div>
  )
}
