"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { Menu, X, Search, ChevronDown, Languages } from "lucide-react"
import { NAV_SECTIONS } from "@/lib/wordpress"
import { LatestTicker } from "@/components/latest-ticker"

function currentDateline() {
  return new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

export function SiteHeader() {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [sectionsOpen, setSectionsOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [language, setLanguage] = useState("en")
  const copy = {
    en: { home: "Home", sections: "Sections", about: "About", search: "Search The Chancellor…", go: "Go" },
    hi: { home: "मुखपृष्ठ", sections: "विभाग", about: "हमारे बारे में", search: "द चांसलर में खोजें…", go: "खोजें" },
    es: { home: "Inicio", sections: "Secciones", about: "Acerca de", search: "Buscar en The Chancellor…", go: "Ir" },
    ur: { home: "صفحۂ اول", sections: "شعبے", about: "ہمارے بارے میں", search: "دی چانسلر میں تلاش کریں…", go: "تلاش" },
  } as const
  const t = copy[language as keyof typeof copy]
  const sectionNames: Record<string, Record<string, string>> = {
    "cover-story": { hi: "मुख्य कहानी", es: "Reportaje principal", ur: "سرورق کی کہانی" },
    editorial: { hi: "संपादकीय", es: "Editorial", ur: "اداریہ" },
    "op-ed": { hi: "विचार", es: "Opinión", ur: "رائے" },
    "geo-politics": { hi: "भू-राजनीति", es: "Geopolítica", ur: "جغرافیائی سیاست" },
    spirituality: { hi: "अध्यात्म", es: "Espiritualidad", ur: "روحانیت" },
    "unsung-heroes": { hi: "अनसुने नायक", es: "Héroes olvidados", ur: "گمنام ہیرو" },
    "book-review": { hi: "पुस्तक समीक्षा", es: "Reseñas de libros", ur: "کتابوں پر تبصرہ" },
    archive: { hi: "अभिलेखागार", es: "Archivo", ur: "آرکائیو" },
  }
  const sectionLabel = (slug: string, fallback: string) =>
    sectionNames[slug]?.[language] || fallback
  const sectionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = window.localStorage.getItem("chancellor-language")
    if (saved === "hi" || saved === "es" || saved === "ur") setLanguage(saved)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === "ur" ? "rtl" : "ltr"
    window.localStorage.setItem("chancellor-language", language)
    window.dispatchEvent(new CustomEvent("chancellor-language-change", { detail: language }))
  }, [language])

  // Close the Sections dropdown on outside click or Escape.
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (sectionsRef.current && !sectionsRef.current.contains(e.target as Node)) {
        setSectionsOpen(false)
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setSectionsOpen(false)
    }
    document.addEventListener("mousedown", onClick)
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("mousedown", onClick)
      document.removeEventListener("keydown", onKey)
    }
  }, [])

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    setSearchOpen(false)
    setMenuOpen(false)
    router.push(`/search?q=${encodeURIComponent(q)}`)
  }


  return (
    <header className="border-b-2 border-foreground bg-background">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      {/* Top utility bar */}
      <div className="border-b border-border">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs">
          <span className="hidden font-sans uppercase tracking-widest text-muted-foreground sm:block">
            {currentDateline()}
          </span>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-1 text-muted-foreground">
              <Languages className="h-4 w-4" />
              <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Choose language" className="max-w-[108px] bg-transparent font-sans text-xs text-foreground outline-none">
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="es">Español</option>
                <option value="ur">اردو</option>
              </select>
            </label>
            <button
              type="button"
              aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen} aria-controls="site-search-panel"
              onClick={() => setSearchOpen((v) => !v)}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation"
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <Link href="/" className="mx-auto block" aria-label="The Chancellor — home">
            <Image
              src="/chancellor-logo.png"
              alt="The Chancellor"
              width={1208}
              height={178}
              priority
              className="h-12 w-auto sm:h-14 md:h-16"
            />
          </Link>
          <span className="hidden w-6 md:block" aria-hidden="true" />
        </div>
        <p className="mt-3 text-center font-sans text-[0.68rem] uppercase tracking-[0.35em] text-muted-foreground">
          A Comprehensive Fortnightly
        </p>
      </div>

      {/* Search bar (toggle) */}
      {searchOpen && (
        <div id="site-search-panel" className="border-t border-border bg-secondary">
          <form
            onSubmit={submitSearch}
            className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3"
          >
            <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <label htmlFor="site-search-input" className="sr-only">Search The Chancellor</label>
            <input
              id="site-search-input"
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.search}
              className="w-full bg-transparent font-serif text-lg outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              className="font-sans text-xs font-semibold uppercase tracking-widest text-accent"
            >
              {t.go}
            </button>
          </form>
        </div>
      )}

      {/* Section navigation */}
      <nav className="border-t border-border" aria-label="Primary navigation">
        <div className="mx-auto hidden max-w-6xl items-center justify-center gap-6 px-4 py-2.5 md:flex">
          <Link
            href="/"
            className="font-sans text-[0.78rem] font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-accent"
          >
            {t.home}
          </Link>

          {/* Sections dropdown */}
          <div className="relative" ref={sectionsRef}>
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={sectionsOpen}
              aria-controls="sections-dropdown"
              onClick={() => setSectionsOpen((v) => !v)}
              className="flex items-center gap-1 font-sans text-[0.78rem] font-semibold uppercase tracking-wider text-foreground transition-colors hover:text-accent"
            >
              {t.sections}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${sectionsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {sectionsOpen && (
              <div id="sections-dropdown" className="absolute left-1/2 top-full z-50 mt-2 w-56 -translate-x-1/2 border-2 border-foreground bg-background shadow-lg">
                {NAV_SECTIONS.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/category/${s.slug}`}
                    onClick={() => setSectionsOpen(false)}
                    className="block border-b border-border px-4 py-2.5 font-sans text-[0.78rem] font-medium uppercase tracking-wider text-muted-foreground transition-colors last:border-b-0 hover:bg-secondary hover:text-accent"
                  >
                    {sectionLabel(s.slug, s.name)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/about"
            className="font-sans text-[0.78rem] font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-accent"
          >
            {t.about}
          </Link>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-navigation" className="flex flex-col md:hidden">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="border-t border-border px-4 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-foreground"
            >
              {t.home}
            </Link>
            <p className="border-t border-border bg-secondary px-4 py-2 font-sans text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              {t.sections}
            </p>
            {NAV_SECTIONS.map((s) => (
              <Link
                key={s.slug}
                href={`/category/${s.slug}`}
                onClick={() => setMenuOpen(false)}
                className="border-t border-border px-4 py-3 pl-6 font-sans text-sm font-medium uppercase tracking-wider text-muted-foreground"
              >
                {s.name}
              </Link>
            ))}
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="border-t border-border px-4 py-3 font-sans text-sm font-semibold uppercase tracking-wider text-foreground"
            >
              {t.about}
            </Link>
          </div>
        )}
      </nav>
      <LatestTicker />
    </header>
  )
}
