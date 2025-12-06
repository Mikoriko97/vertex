"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Sun, Moon } from "lucide-react"

const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Features", href: "#features" },
  { label: "Technology", href: "#technology" },
  { label: "Token", href: "#token" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Team", href: "#team" },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(true)

  return (
    <>
      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-border">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-primary font-bold text-xl">V</span>
            <span className="font-semibold text-foreground">Vertex</span>
          </Link>
          <button onClick={() => setIsOpen(!isOpen)} className="text-foreground">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-background pt-20">
          <nav className="px-6 py-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block py-4 text-muted-foreground hover:text-foreground transition-colors border-b border-border"
              >
                {item.label}
              </Link>
            ))}
            <Link href="#" className="block mt-8 py-3 px-6 bg-primary text-primary-foreground text-center font-medium">
              Launch App
            </Link>
          </nav>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 flex-col border-r border-border bg-background z-50">
        <div className="p-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">V</span>
            </div>
            <span className="font-semibold text-xl text-foreground">Vertex</span>
          </Link>
        </div>

        <nav className="flex-1 px-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block py-3 text-muted-foreground hover:text-primary transition-colors text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Decorative element */}
        <div className="px-6 mb-8">
          <div className="h-32 w-full relative">
            <svg viewBox="0 0 100 100" className="w-full h-full text-accent opacity-60">
              {[...Array(8)].map((_, i) => (
                <path
                  key={i}
                  d={`M ${10 + i * 12} 90 Q ${15 + i * 12} 50, ${10 + i * 12} 10`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </div>
        </div>

        <div className="p-6 border-t border-border">
          <button
            onClick={() => setIsDark(!isDark)}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
            <span>{isDark ? "Light mode" : "Dark mode"}</span>
          </button>
        </div>
      </aside>
    </>
  )
}
