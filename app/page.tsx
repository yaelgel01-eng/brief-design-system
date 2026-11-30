import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

const tokens = [
  ["background", "bg-background"],
  ["foreground", "bg-foreground"],
  ["card", "bg-card"],
  ["primary", "bg-primary"],
  ["primary-foreground", "bg-primary-foreground"],
  ["secondary", "bg-secondary"],
  ["muted", "bg-muted"],
  ["muted-foreground", "bg-muted-foreground"],
  ["accent", "bg-accent"],
  ["destructive", "bg-destructive"],
  ["border", "bg-border"],
  ["ring", "bg-ring"],
  ["ai", "bg-ai"],
  ["ai-foreground", "bg-ai-foreground"],
  ["claude", "bg-claude"],
] as const

export default function TokensPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 p-6">
      <header className="flex items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-heading-xl">Variables מפיגמה</h1>
          <p className="text-body-md text-muted-foreground">
            כל צבע כאן מגיע מ־globals.css. החליפו מצב כדי לראות את Dark.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tokens.map(([name, cls]) => (
          <li
            key={name}
            className="flex items-center gap-3 rounded-md border border-border bg-card p-3"
          >
            <span className={`size-8 shrink-0 rounded-sm border border-border ${cls}`} />
            <span className="text-label-md text-card-foreground">{name}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        <Link href="/showcase" className="text-label-link text-foreground underline">
          ל־Showcase של הקומפוננטות
        </Link>
        <Link href="/project" className="text-label-link text-foreground underline">
          למסך בית הפרויקט
        </Link>
      </div>
    </main>
  )
}
