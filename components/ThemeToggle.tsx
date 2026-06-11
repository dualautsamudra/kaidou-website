'use client'

import { Moon } from 'lucide-react'

export default function ThemeToggle() {
  return (
    <button
      className="
        rounded-md
        border
        p-2
        hover:bg-muted
      "
    >
      <Moon className="h-4 w-4" />
    </button>
  )
}