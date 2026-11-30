"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Seam } from "@/components/ui/seam"
import { TopBar } from "@/components/ui/top-bar"
import { ThemeToggle } from "@/components/theme-toggle"

type Step = "1" | "2" | "3"

export default function ShowcasePage() {
  const [ready, setReady] = React.useState(true)
  const [saved, setSaved] = React.useState(false)
  const [step, setStep] = React.useState<Step>("1")

  const next = () => setStep((s) => (s === "3" ? "3" : (String(Number(s) + 1) as Step)))
  const back = () => setStep((s) => (s === "1" ? "1" : (String(Number(s) - 1) as Step)))

  return (
    <main className="mx-auto flex w-full max-w-md flex-col gap-6 p-6">
      <header className="flex items-center justify-between gap-4">
        <h1 className="text-heading-lg">Showcase</h1>
        <ThemeToggle />
      </header>

      <p className="text-body-sm text-muted-foreground">
        העבירו עכבר, לחצו, או עברו עם Tab כדי לראות את הקומפוננטות מגיבות.
      </p>

      {/* top-bar + Stepper + seam + Card: "לפתוח" moves to the next step, the back arrow goes back */}
      <section className="flex flex-col gap-4 overflow-clip rounded-lg bg-background py-4">
        <TopBar current={step} onBack={back} />
        <Seam />
        <div className="px-4">
          <Card
            title="מיתוג למוזיאון האור"
            body="זהות חזותית חדשה למוזיאון לאמנות אור."
            onAction={next}
          />
        </div>
      </section>

      {/* Button: a slice of a real screen */}
      <section className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5 text-card-foreground">
        <div className="flex flex-col gap-1">
          <h2 className="text-heading-md">הבריף מוכן</h2>
          <p className="text-body-md text-muted-foreground">
            אפשר להמשיך לבחירת כיוון, או לשמור לאחר כך.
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

        {/* Side by side = same size (default), like the bottom bar in the app */}
        <div className="flex flex-wrap items-center gap-3">
          <Button label="להמשיך" disabled={!ready} />
          <Button
            variant="secondary"
            showIcon={false}
            label={saved ? "נשמר" : "לשמור לאחר כך"}
            onClick={() => setSaved((v) => !v)}
          />
        </div>

        <Button variant="ghost" size="sm" label="לראות את הבריף המלא" className="self-start" />
      </section>

      {/* Sizes: sm · default · lg, shown on their own, not inside a card */}
      <section className="flex flex-col gap-3">
        <h2 className="text-label-md text-muted-foreground">גדלים: sm · default · lg</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm" label="sm" />
          <Button size="default" label="default" />
          <Button size="lg" label="lg" />
        </div>
      </section>

      <Link href="/project" className="text-label-link text-foreground underline">
        למסך בית הפרויקט
      </Link>
    </main>
  )
}
