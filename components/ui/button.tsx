import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { ArrowIcon } from "@/components/icons/arrow"

/**
 * Button — Figma component set 1698:317 (page "Components").
 *
 * Figma Variant properties  -> props `variant`, `size`
 * Figma Boolean `showIcon`  -> prop `showIcon`
 * Figma Instance swap icon  -> prop `icon`
 * Figma text (label)        -> prop `label` (or children)
 * Figma `state`             -> NOT a prop: hover / active (pressed) /
 *                              focus-visible / disabled happen in the browser.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-full whitespace-nowrap transition-colors outline-none select-none cursor-pointer disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // White primary with a black arrow circle, label centered
        default:
          "border border-border bg-primary text-primary-foreground drop-shadow-soft hover:bg-primary-hover active:bg-primary-pressed active:drop-shadow-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:bg-muted disabled:text-muted-foreground disabled:drop-shadow-none",
        secondary:
          "border border-border bg-secondary text-secondary-foreground drop-shadow-soft hover:bg-accent active:bg-accent-pressed active:drop-shadow-none focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:bg-muted disabled:text-muted-foreground disabled:drop-shadow-none",
        outline:
          "border border-input bg-background text-foreground hover:bg-accent active:bg-accent-pressed focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring disabled:border-border disabled:bg-muted disabled:text-muted-foreground",
        // Link with an underline
        ghost:
          "text-foreground underline hover:bg-accent active:bg-accent-pressed focus-visible:ring-2 focus-visible:ring-ring disabled:text-muted-foreground",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover active:bg-destructive-pressed focus-visible:ring-2 focus-visible:ring-ring disabled:bg-muted disabled:text-muted-foreground",
      },
      size: {
        sm: "gap-2 px-4 py-2 text-label-md",
        default: "gap-3 px-5 py-3 text-label-md",
        lg: "gap-3 px-6 py-3 text-heading-md",
      },
    },
    compoundVariants: [
      // The default (primary) button keeps space/2 padding on every side
      { variant: "default", className: "p-2" },
      // In Figma, ghost lg keeps the label/md text style
      { variant: "ghost", size: "lg", className: "text-label-md" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Arrow circle of the default variant: 20 / 28 / 32 px, icon 14.4 / 16.8 / 19.2 px.
// Written as fractions of the circle (14.4/20 = 18/25, 16.8/28 = 19.2/32 = 3/5),
// because Tailwind has no size-3.6 / size-4.2 / size-4.8.
const circleSize = { sm: "size-5", default: "size-7", lg: "size-8" } as const
const circleIconSize = {
  sm: "[&_svg]:size-18/25",
  default: "[&_svg]:size-3/5",
  lg: "[&_svg]:size-3/5",
} as const

type ButtonProps = Omit<React.ComponentProps<"button">, "children"> &
  VariantProps<typeof buttonVariants> & {
    /** Figma Boolean property `showIcon` */
    showIcon?: boolean
    /** Figma Instance swap (icon). Defaults to Icon/arrow */
    icon?: React.ReactNode
    /** Figma text property (label). Defaults to "להמשיך" like in Figma */
    label?: string
    children?: React.ReactNode
  }

function Button({
  className,
  variant = "default",
  size = "default",
  showIcon = true,
  icon,
  label = "להמשיך",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const s = size ?? "default"
  const text = children ?? label
  const iconNode = icon ?? <ArrowIcon />

  return (
    <button
      type={type}
      data-slot="button"
      data-variant={variant}
      data-size={s}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {variant === "default" ? (
        <>
          {/* "balance": an empty box the size of the circle, so the label stays centered */}
          {showIcon && <span aria-hidden="true" className={cn("shrink-0", circleSize[s])} />}
          <span className="min-w-0 flex-1 text-center">{text}</span>
          {showIcon && (
            <span
              aria-hidden="true"
              className={cn(
                "flex shrink-0 items-center justify-center rounded-full bg-primary-foreground text-primary group-disabled/button:bg-muted-foreground group-disabled/button:text-muted",
                circleSize[s],
                circleIconSize[s]
              )}
            >
              {iconNode}
            </span>
          )}
        </>
      ) : (
        <>
          <span>{text}</span>
          {showIcon && <span aria-hidden="true" className="flex [&_svg]:size-4.5">{iconNode}</span>}
        </>
      )}
    </button>
  )
}

export { Button, buttonVariants }
export type { ButtonProps }
