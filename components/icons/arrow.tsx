import * as React from "react"

/**
 * Icon/arrow — exported from Figma (node 1697:9).
 * Drawn on a 24px grid; the color follows `currentColor`.
 */
export function ArrowIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M19 12H5M11 18L5 12L11 6" />
    </svg>
  )
}
