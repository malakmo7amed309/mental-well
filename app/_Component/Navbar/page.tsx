"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { getSession, endSession, getProfile, type Session } from "@/lib/auth"
import { AvatarView } from "@/lib/avatars"
import { ThemeToggle, TextSizeToggle } from "@/lib/theme"
import { LangToggle, useLang } from "@/lib/i18n"
import { Menu, UserRound, X } from "lucide-react"

const links = [
  { path: "/assessment", key: "nav.assessment" },
  { path: "/dashboard", key: "nav.dashboard" },
  { path: "/journal", key: "nav.journal" },
  { path: "/doctors", key: "nav.doctors" },
  { path: "/resources", key: "nav.resources" },
  { path: "/support", key: "nav.support" },
  { path: "/assessment/result", key: "nav.result" },
] as const

const guestLinks = [
  { path: "/login", key: "nav.signIn" },
  { path: "/register", key: "nav.signUp" },
] as const

export function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const [session, setSession] = useState<Session | null>(null)
  const [avatar, setAvatar] = useState<string | undefined>(undefined)
  const [avatarId, setAvatarId] = useState<string | undefined>(undefined)

  useEffect(() => {
    const sync = () => { const p = getProfile(); setSession(getSession()); setAvatar(p.avatar); setAvatarId(p.avatarId) }
    sync()
    window.addEventListener("session-change", sync)
    window.addEventListener("storage", sync)
    return () => {
      window.removeEventListener("session-change", sync)
      window.removeEventListener("storage", sync)
    }
  }, [])

  const logout = () => {
    endSession()
    setOpen(false)
    router.push("/")
  }

  const item = (l: { path: string; key: any }) => {
    const active = pathname === l.path || (l.path === "/assessment" && (pathname === "/assessment/test" || pathname === "/assessment/review"))
    return (
      <Link
        key={l.path}
        href={l.path}
        onClick={() => setOpen(false)}
        className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/15 ${active ? "bg-white/20" : ""}`}
      >
        {t(l.key)}
      </Link>
    )
  }

  const chip = (name: string, photo?: string, chosen?: string) => (
    <span className="rounded-full ring-1 ring-white/60" data-testid="nav-avatar">
      <AvatarView photo={photo} avatarId={chosen} name={name} className="h-7 w-7" />
    </span>
  )

  const authItems = session ? (
    <>
      <Link href="/profile" onClick={() => setOpen(false)} className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-white/15 ${pathname === "/profile" ? "bg-white/20" : ""}`}>
        {chip(session.name, avatar, avatarId)}
        <span>{t("nav.hi")}, {session.name}</span>
      </Link>
      <button onClick={logout} className="rounded-md px-3 py-2 text-start text-sm font-medium hover:bg-white/15">{t("nav.logout")}</button>
    </>
  ) : (
    <>
      <Link href="/profile" onClick={() => setOpen(false)} className={`flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-white/15 ${pathname === "/profile" ? "bg-white/20" : ""}`}>
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/25"><UserRound size={13} /></span>
        <span>{t("nav.profile")}</span>
      </Link>
      <>{guestLinks.map(item)}</>
    </>
  )

  return (
    <header className="sticky top-0 z-50 bg-[#2f7d6b] text-white shadow-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/logo/icon.jpeg" alt="Mental Well logo" width={36} height={36} className="rounded-full bg-white object-contain p-0.5" />
          <span className="text-lg font-extrabold tracking-tight">MentalWell</span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">{links.map(item)}</div>
        <div className="hidden items-center gap-1 xl:flex">
          <LangToggle />
          <TextSizeToggle />
          <ThemeToggle />
          {authItems}
        </div>

        <button
          className="rounded-md p-2 hover:bg-white/15 xl:hidden"
          aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-1 border-t border-white/20 px-4 pb-4 pt-2 xl:hidden">
          {links.map(item)}
          <div className="my-1 h-px bg-white/20" />
          <LangToggle className="justify-start" />
          <TextSizeToggle className="justify-start" />
          <ThemeToggle className="justify-start" />
          {authItems}
        </div>
      )}
    </header>
  )
}
