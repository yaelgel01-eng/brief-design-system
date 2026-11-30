import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * Card — Figma component 1699:115 (page "Components").
 *
 * Figma Text `title`         -> prop `title`
 * Figma Text `body`          -> prop `body`
 * Figma Boolean `showBody`   -> prop `showBody`
 * Figma Boolean `showAction` -> prop `showAction`
 * The action is a Button instance (secondary, sm, no icon, "לפתוח") -> `onAction`
 */
type CardProps = Omit<React.ComponentProps<"article">, "title"> & {
  title?: string
  body?: string
  showBody?: boolean
  showAction?: boolean
  onAction?: () => void
}

function Card({
  title = "מיתוג למוזיאון האור",
  body = "זהות חזותית חדשה למוזיאון לאמנות אור.",
  showBody = true,
  showAction = true,
  onAction,
  className,
  ...props
}: CardProps) {
  return (
    <article
      data-slot="card"
      className={cn(
        "flex w-full flex-col gap-3 rounded-lg border border-(length:--stroke-default) border-border bg-card p-4 text-card-foreground drop-shadow-soft",
        className
      )}
      {...props}
    >
      <h3 className="text-heading-md text-card-foreground">{title}</h3>
      {showBody && <p className="text-body-md text-muted-foreground">{body}</p>}
      {showAction && (
        <div className="flex w-full items-center justify-end">
          <Button variant="secondary" size="sm" showIcon={false} label="לפתוח" onClick={onAction} />
        </div>
      )}
    </article>
  )
}

export { Card }
export type { CardProps }
