import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * seam — Figma component 1710:170 (page "Components").
 * "קו תפר עם חריצים בצדדים. מפריד בין הראש לתוכן."
 * A dashed line with a notch on each side. The notches sit half outside
 * the seam, so the parent should clip overflow (like the screen frame in Figma).
 * Use `overflow-clip`, not `overflow-hidden`: a hidden box can still be scrolled
 * sideways when something inside it gets focus.
 */
function Seam({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="seam"
      role="separator"
      className={cn("relative flex h-6 w-full items-center px-5", className)}
      {...props}
    >
      {/* dash-line, with a subtle 1px raise-highlight under each dash */}
      <span className="h-0 flex-1 border-t-(length:--stroke-focus) border-dashed border-muted-foreground drop-shadow-raise" />
      {/* notch-right / notch-left, with a subtle inner edge (inset raise-highlight) */}
      <span className="pointer-events-none absolute top-0 -right-3 size-6 rounded-full bg-foreground inset-shadow-raise" />
      <span className="pointer-events-none absolute top-0 -left-3 size-6 rounded-full bg-foreground inset-shadow-raise" />
    </div>
  )
}

export { Seam }
