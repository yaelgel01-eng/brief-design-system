import * as React from "react"

/**
 * Icon/close — exported from Figma (node 1697:27).
 * The color follows `currentColor` (foreground).
 */
export function CloseIcon(props: React.ComponentProps<"svg">) {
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
      <path d="M6 6L18 18M18 6L6 18" />
    </svg>
  )
}
