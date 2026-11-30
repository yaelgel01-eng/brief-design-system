"use client"

import * as React from "react"

/** Light/Dark switch: adds or removes the `dark` class on <html>. */
export function ThemeToggle() {
  const [dark, setDark] = React.useState(false)

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle("dark", next)
    setDark(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      className="rounded-full border border-border bg-card px-4 py-2 text-label-md text-card-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {dark ? "מצב בהיר" : "מצב כהה"}
    </button>
  )
}
