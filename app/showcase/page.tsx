"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

export default function ShowcasePage() {
  const [ready, setReady] = React.useState(true)
  const [saved, setSaved] = React.useState(false)

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 p-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-heading-lg">Showcase · כפתור</h1>
        <ThemeToggle />
      </header>

      <p className="text-body-sm text-muted-foreground">
        העבירו עכבר, לחצו, או עברו עם Tab כדי לראות את הכפתורים מגיבים.
      </p>

      {/* A slice of a real screen: a brief card with its actions */}
      <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 text-card-foreground">
        <div className="flex flex-col gap-1">
          <h2 className="text-heading-md">מיתוג למוזיאון האור</h2>
          <p className="text-body-md text-muted-foreground">
            הבריף מוכן. אפשר להמשיך לבחירת כיוון, או לשמור לאחר כך.
          </p>
        </div>

        <label className="flex items-center gap-2 text-body-sm text-muted-foreground">
          <input
            type="checkbox"
            checked={ready}
            onChange={(e) => setReady(e.target.checked)}
            className="size-4 accent-foreground"
          />
          הבריף מלא (כשלא מסומן, הכפתור הראשי נעול)
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg" label="להמשיך" disabled={!ready} />
          <Button
            variant="secondary"
            showIcon={false}
            label={saved ? "נשמר" : "לשמור לאחר כך"}
            onClick={() => setSaved((v) => !v)}
          />
        </div>

        <Button variant="ghost" size="sm" label="לראות את הבריף המלא" className="self-start" />
      </section>
    </main>
  )
}
