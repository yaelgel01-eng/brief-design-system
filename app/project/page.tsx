"use client"

import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Seam } from "@/components/ui/seam"
import { TopBar } from "@/components/ui/top-bar"
import { PhoneFrame } from "@/components/phone-frame"

/**
 * Screen: "בית הפרויקט · מיתוג למוזיאון האור" — Figma 1707:73 (Dark copy 1707:217),
 * page "Screens" (1692:3). Built only from components/ui and the tokens.
 */
const requirements = [
  { title: "שפה צעירה ונועזת" },
  {
    title: "טיפוגרפיה שעובדת בעברית ובאנגלית",
    body: "כדאי לבדוק • השראה שמורה עם אנגלית בלבד",
  },
  { title: "מתאים לפוסטר, לאינסטגרם ולמסך קטן" },
]

export default function ProjectHomePage() {
  const router = useRouter()

  return (
    // The 360px screen. overflow-clip hides the outer half of the seam notches.
    // On wide screens PhoneFrame shows it inside a phone-like card, 800px high like the Figma frame.
    <PhoneFrame>
    <main className="mx-auto flex min-h-dvh w-full max-w-90 flex-col overflow-clip bg-background pt-8 sm:min-h-200">
      {/* Back has no target in this sample, so it does nothing */}
      <TopBar current="2" />

      {/* כותרת ומטרה */}
      <div className="flex flex-col gap-1 px-4 py-2">
        <h1 className="text-heading-xl text-foreground">מיתוג למוזיאון האור</h1>
        <p className="text-body-sm text-muted-foreground">המטרה: זהות חזותית למוזיאון האור</p>
      </div>

      <Seam />

      {/* תוכן */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* הבריף */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-label-md text-muted-foreground">הבריף</span>
          <Button variant="ghost" size="sm" showIcon={false} label="לערוך את הבריף" />
        </div>

        {/* סיכום ומצב */}
        <div className="flex flex-col">
          <h2 className="text-heading-md text-foreground">3 דרישות מחכות לפתרון</h2>
          <p className="text-body-sm text-muted-foreground">עוד לא נבחר פתרון לאף אחת מהן</p>
        </div>

        {/* דרישות */}
        <div className="flex flex-col gap-2">
          {requirements.map((r) => (
            <Card
              key={r.title}
              title={r.title}
              body={r.body}
              showBody={Boolean(r.body)}
              showAction={false}
            />
          ))}
        </div>
      </div>

      {/* פעולות */}
      <div className="flex flex-col items-center gap-1 px-4 pt-2 pb-6">
        <Button
          size="lg"
          label="לראות את ההשראות ששמרתם"
          className="w-full"
          onClick={() => router.push("/showcase")}
        />
        <Button variant="ghost" showIcon={false} label="למצוא עוד השראות" />
      </div>
    </main>
    </PhoneFrame>
  )
}
