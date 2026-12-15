"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Seam } from "@/components/ui/seam"
import { Stepper } from "@/components/ui/stepper"
import { TopBar } from "@/components/ui/top-bar"
import { TopBarAction } from "@/components/ui/top-bar-action"
import { ThemeToggle } from "@/components/theme-toggle"
import { PhoneFrame } from "@/components/phone-frame"

type Step = "1" | "2" | "3"

/** One component per section: "Hebrew name · component name", one plain line, then a live demo. */
function DemoSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="flex flex-col gap-4 border-t border-border pt-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-heading-md text-foreground">{title}</h2>
        <p className="text-body-md text-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

export default function ShowcasePage() {
  const [ready, setReady] = React.useState(true)
  const [saved, setSaved] = React.useState(false)
  const [step, setStep] = React.useState<Step>("1")

  const next = () => setStep((s) => (s === "3" ? "3" : (String(Number(s) + 1) as Step)))
  const back = () => setStep((s) => (s === "1" ? "1" : (String(Number(s) - 1) as Step)))

  return (
    // One centered phone-width column, like the app: 360px frame, 16px side padding.
    // On wide screens PhoneFrame shows it inside a phone-like card.
    <PhoneFrame>
    <main className="mx-auto flex w-full max-w-90 flex-col gap-6 overflow-clip px-4 py-8">
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-heading-lg text-foreground">Showcase</h1>
          <ThemeToggle />
        </div>
        <p className="text-body-md text-foreground">
          הקומפוננטות של פרויקט לפי בריף, כמו בפיגמה. העבירו עכבר, לחצו, או עברו עם Tab.
        </p>
      </header>

      <DemoSection
        title="כפתור · Button"
        description="מפעיל פעולה. הראשי לבן עם עיגול חץ, ולידו כפתור משני וקישור."
      >
        <label className="flex items-center gap-2 text-body-md text-foreground">
          <input
            type="checkbox"
            checked={ready}
            onChange={(e) => setReady(e.target.checked)}
            className="size-4 shrink-0 accent-foreground"
          />
          הבריף מלא (כשלא מסומן, הכפתור הראשי נעול)
        </label>

        {/* Side by side = same size, like the bottom bar in the app */}
        <div className="flex items-center gap-3">
          <Button label="להמשיך" disabled={!ready} />
          <Button
            variant="secondary"
            showIcon={false}
            label={saved ? "נשמר" : "לשמור לאחר כך"}
            onClick={() => setSaved((v) => !v)}
          />
        </div>

        {/* -ms-4 cancels the ghost button's own 16px side padding, so its text lines up with the column edge */}
        <Button variant="ghost" size="sm" showIcon={false} label="לראות את הבריף המלא" className="-ms-4 self-start" />

        <div className="flex flex-col gap-2">
          <h3 className="text-label-md text-foreground">גדלים</h3>
          {/* Stacked: the three sizes side by side are wider than the 328px column */}
          <div className="flex flex-col items-start gap-2">
            <Button size="sm" label="sm" />
            <Button size="default" label="default" />
            <Button size="lg" label="lg" />
          </div>
        </div>
      </DemoSection>

      <DemoSection
        title="שורה עליונה · top-bar"
        description="השורה בראש כל מסך: חזרה, השלבים של הפרויקט, והסימן של Claude. החץ מחזיר שלב אחורה."
      >
        <TopBar current={step} action="back" onAction={back} className="px-0" />
      </DemoSection>

      <DemoSection
        title="פעולה בשורה העליונה · top-bar-action"
        description="המקום הימני בשורה העליונה: חזרה, סגירה, ביטול, או מקום ריק כדי שהשלבים לא יזוזו."
      >
        <div className="flex items-start gap-6">
          {(["back", "close", "cancel", "none"] as const).map((type) => (
            <div key={type} className="flex flex-col items-center gap-1">
              <span className="flex size-11 items-center justify-center rounded-full border border-dashed border-border">
                <TopBarAction type={type} />
              </span>
              <span className="text-body-sm text-muted-foreground">{type}</span>
            </div>
          ))}
        </div>
      </DemoSection>

      <DemoSection
        title="שורת שלבים · Stepper"
        description="מראה באיזה שלב הפרויקט נמצא: בריף, השראות או החלטה."
      >
        <Stepper current={step} className="self-start" />
      </DemoSection>

      <DemoSection
        title="קו התלישה · seam"
        description="מפריד בין ראש המסך לתוכן, כמו דף שנתלש מפנקס."
      >
        {/* Clipped like the screen frame, so the notches show as half circles */}
        <div className="overflow-clip">
          <Seam />
        </div>
      </DemoSection>

      <DemoSection
        title="כרטיס · Card"
        description="מציג פריט אחד, למשל דרישה מהבריף. ״לפתוח״ מעביר לשלב הבא."
      >
        <Card
          title="מיתוג למוזיאון האור"
          body="זהות חזותית חדשה למוזיאון לאמנות אור."
          onAction={next}
        />
        <Card title="שפה צעירה ונועזת" showBody={false} showAction={false} />
      </DemoSection>

      <Link href="/project" className="self-start text-label-link text-foreground underline">
        למסך בית הפרויקט
      </Link>
    </main>
    </PhoneFrame>
  )
}
