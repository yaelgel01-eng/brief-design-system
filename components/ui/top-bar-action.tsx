import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronBackIcon } from "@/components/icons/chevron-back"
import { CloseIcon } from "@/components/icons/close"

/**
 * top-bar-action — Figma component set 1836:274 (page "Components").
 * The right slot of the top-bar, always 44px so the Stepper never moves.
 *
 * Figma Variant `type` -> prop `type`
 *   back   — חזרה צעד אחד אחורה בתוך הפרויקט
 *   close  — סגירה של מסך ההתחלה, חזרה לגלריה
 *   cancel — ביטול כש־Claude עובד. הקובץ שהועלה נשמר
 *   none   — מקום ריק בגודל 44, כדי שהפס לא יזוז
 */
type TopBarActionType = "back" | "close" | "cancel" | "none"

type TopBarActionProps = Omit<React.ComponentProps<"button">, "type"> & {
  type?: TopBarActionType
}

const labels: Record<Exclude<TopBarActionType, "none">, string> = {
  back: "חזרה",
  close: "סגירה",
  cancel: "ביטול",
}

function TopBarAction({ type = "back", className, ...props }: TopBarActionProps) {
  if (type === "none") {
    return <span data-slot="top-bar-action" data-type="none" aria-hidden="true" className={cn("block size-11 shrink-0", className)} />
  }

  return (
    <button
      type="button"
      data-slot="top-bar-action"
      data-type={type}
      aria-label={labels[type]}
      className={cn(
        "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground outline-none focus-visible:ring-(length:--stroke-focus) focus-visible:ring-ring [&_svg]:block [&_svg]:size-6",
        className
      )}
      {...props}
    >
      {type === "back" ? <ChevronBackIcon /> : <CloseIcon />}
    </button>
  )
}

export { TopBarAction }
export type { TopBarActionProps, TopBarActionType }
