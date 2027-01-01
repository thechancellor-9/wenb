"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { NAV_SECTIONS } from "@/lib/wordpress"

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/share/1APSKJyG4g/", mark: "f" },
  { name: "X", href: "https://x.com/TheChancelzqy", mark: "𝕏" },
  { name: "Instagram", href: "https://www.instagram.com/chancellor7881?igsh=MTBtdWc5aGhpaTFnNg==", mark: "◎" },
  { name: "YouTube", href: "https://www.youtube.com/@TheChancellor-f6x", mark: "▶" },
]

const sectionNames: Record<string, Record<string, string>> = {
  "cover-story": { hi: "मुख्य कहानी", es: "Reportaje principal", ur: "سرورق کی کہانی" }, editorial: { hi: "संपादकीय", es: "Editorial", ur: "اداریہ" }, "op-ed": { hi: "विचार", es: "Opinión", ur: "رائے" }, "geo-politics": { hi: "भू-राजनीति", es: "Geopolítica", ur: "جغرافیائی سیاست" }, spirituality: { hi: "अध्यात्म", es: "Espiritualidad", ur: "روحانیت" }, "unsung-heroes": { hi: "अनसुने नायक", es: "Héroes olvidados", ur: "گمنام ہیرو" }, "book-review": { hi: "पुस्तक समीक्षा", es: "Reseñas de libros", ur: "کتابوں پر تبصرہ" }, archive: { hi: "अभिलेखागार", es: "Archivo", ur: "آرکائیو" },
}

const translations = {
  en: { follow: "Follow The Chancellor", sections: "Sections", paper: "The Paper", about: "About Us", editorials: "Editorials", archive: "Archive", legacy: "Legacy Site", rights: "All rights reserved.", description: "is a fortnightly newspaper covering politics, geopolitics, history, culture, and ideas from around the world—independent journalism with a global perspective." },
  hi: { follow: "द चांसलर को फ़ॉलो करें", sections: "विभाग", paper: "अख़बार", about: "हमारे बारे में", editorials: "संपादकीय", archive: "अभिलेखागार", legacy: "पुरानी वेबसाइट", rights: "सर्वाधिकार सुरक्षित।", description: "राजनीति, भू-राजनीति, इतिहास, संस्कृति और दुनिया भर के विचारों को समेटने वाला पाक्षिक समाचार-पत्र है—वैश्विक दृष्टिकोण के साथ स्वतंत्र पत्रकारिता।" },
  es: { follow: "Sigue a The Chancellor", sections: "Secciones", paper: "El periódico", about: "Quiénes somos", editorials: "Editoriales", archive: "Archivo", legacy: "Sitio anterior", rights: "Todos los derechos reservados.", description: "es un periódico quincenal sobre política, geopolítica, historia, cultura e ideas de todo el mundo: periodismo independiente con una perspectiva global." },
  ur: { follow: "دی چانسلر کو فالو کریں", sections: "شعبے", paper: "اخبار", about: "ہمارے بارے میں", editorials: "اداریے", archive: "آرکائیو", legacy: "پرانی ویب سائٹ", rights: "جملہ حقوق محفوظ ہیں۔", description: "سیاست، جغرافیائی سیاست، تاریخ، ثقافت اور دنیا بھر کے خیالات پر ایک پندرہ روزہ اخبار ہے—عالمی نقطۂ نظر کے ساتھ آزاد صحافت۔" },
} as const

export function SiteFooter() {
  const [language, setLanguage] = useState<keyof typeof translations>("en")
  useEffect(() => {
    const saved = window.localStorage.getItem("chancellor-language")
    if (saved === "hi" || saved === "es" || saved === "ur") setLanguage(saved)
    const onStorage = () => {
      const next = window.localStorage.getItem("chancellor-language")
      if (next === "hi" || next === "es" || next === "ur" || next === "en") setLanguage(next)
    }
    window.addEventListener("storage", onStorage)
    window.addEventListener("chancellor-language-change", onStorage as EventListener)
    return () => { window.removeEventListener("storage", onStorage); window.removeEventListener("chancellor-language-change", onStorage as EventListener) }
  }, [])
  const t = translations[language]
  const year = new Date().getFullYear()
  return (
    <footer dir={language === "ur" ? "rtl" : "ltr"} className="mt-16 border-t-2 border-foreground bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_auto]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">The Chancellor</h2>
            <p className="mt-3 max-w-sm font-serif text-[0.95rem] leading-relaxed text-muted-foreground">
              <em>The Chancellor</em> {t.description}
            </p>
            <div className="mt-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground">{t.follow}</h3>
              <div className="mt-3 flex items-center gap-3">
                {socialLinks.map(({ name, href, mark }) => (
                  <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`The Chancellor on ${name}`} title={name} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                    <span className="text-xl font-bold" aria-hidden="true">{mark}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <nav aria-label={t.sections}>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground">{t.sections}</h3>
            <ul className="mt-4 space-y-2">
              {NAV_SECTIONS.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/category/${s.slug}`} className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">{sectionNames[s.slug]?.[language] || s.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label={t.paper}>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground">{t.paper}</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">{t.about}</Link></li>
              <li><Link href="/category/editorial" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">{t.editorials}</Link></li>
              <li><Link href="/category/archive" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">{t.archive}</Link></li>
              <li><a href="https://thechancellor.in" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">{t.legacy}</a></li>
            </ul>
          </nav>
          <div className="flex items-center justify-center md:justify-end md:pl-4">
            <img src="/himalayan-heritage-foundation.webp" alt="Himalayan Heritage Foundation" width="120" height="120" className="h-auto w-[76px] object-contain mix-blend-multiply sm:w-[92px] md:w-[108px] lg:w-[120px]" loading="lazy" />
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">© {year} The Chancellor. {t.rights}</p>
        </div>
      </div>
    </footer>
  )
}
