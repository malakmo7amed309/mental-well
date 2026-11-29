"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const links = [
  { path: "/assessment/test", label: "Assessment" },
  { path: "/dashboard", label: "Dashboard" },
  { path: "/doctors", label: "Doctors" },
  { path: "/resources", label: "Resources" },
  { path: "/support", label: "Support" },
  { path: "/assessment/result", label: "Result" },
]

const authLinks = [
  { path: "/login", label: "Sign in" },
  { path: "/register", label: "Sign up" },
  { path: "/profile", label: "Profile" },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  const item = (l: { path: string; label: string }) => {
    const active = pathname === l.path
    return (
      <Link
        key={l.path}
        href={l.path}
        onClick={() => setOpen(false)}
        className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/15 ${active ? "bg-white/20" : ""}`}
      >
        {l.label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-50 bg-[#518D70] text-white shadow-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/logo/icon.jpeg" alt="Mental Well logo" width={36} height={36} className="rounded-full bg-white object-contain p-0.5" />
          <span className="text-lg font-extrabold tracking-tight">MentalWell</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">{links.map(item)}</div>
        <div className="hidden items-center gap-1 md:flex">{authLinks.map(item)}</div>

        <button
          className="rounded-md p-2 hover:bg-white/15 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-white/20 px-4 pb-4 pt-2 md:hidden">
          {links.map(item)}
          <div className="my-1 h-px bg-white/20" />
          {authLinks.map(item)}
        </div>
      )}
    </header>
  )
}
