import Link from "next/link"
import { NAV_SECTIONS } from "@/lib/wordpress"

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/share/1APSKJyG4g/", mark: "f" },
  { name: "X", href: "https://x.com/TheChancelzqy", mark: "𝕏" },
  { name: "Instagram", href: "https://www.instagram.com/chancellor7881?igsh=MTBtdWc5aGhpaTFnNg==", mark: "◎" },
  { name: "YouTube", href: "https://www.youtube.com/@TheChancellor-f6x", mark: "▶" },
]

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-16 border-t-2 border-foreground bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_auto]">
          <div>
            <h2 className="font-serif text-2xl font-bold text-foreground">
              The Chancellor
            </h2>
            <p className="mt-3 max-w-sm font-serif text-[0.95rem] leading-relaxed text-muted-foreground">
              <em>The Chancellor</em> is a fortnightly newspaper covering politics,
              geopolitics, history, culture, and ideas from around the world—independent
              journalism with a global perspective.
            </p>
            <div className="mt-5">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground">
                Follow The Chancellor
              </h3>
              <div className="mt-3 flex items-center gap-3">
                {socialLinks.map(({ name, href, mark }) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`The Chancellor on ${name}`}
                    title={name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    <span className="text-xl font-bold" aria-hidden="true">{mark}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <nav aria-label="Sections">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground">
              Sections
            </h3>
            <ul className="mt-4 space-y-2">
              {NAV_SECTIONS.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/category/${s.slug}`} className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="The paper">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground">
              The Paper
            </h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/about" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">About Us</Link></li>
              <li><Link href="/category/editorial" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">Editorials</Link></li>
              <li><Link href="/category/archive" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">Archive</Link></li>
              <li><a href="https://thechancellor.in" className="font-sans text-sm text-muted-foreground transition-colors hover:text-accent">Legacy Site</a></li>
            </ul>
          </nav>

          <div className="flex items-center justify-center md:justify-end md:pl-4">
            <img
              src="/himalayan-heritage-foundation.webp"
              alt="Himalayan Heritage Foundation"
              width="120"
              height="120"
              className="h-auto w-[76px] object-contain mix-blend-multiply sm:w-[92px] md:w-[108px] lg:w-[120px]"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-border pt-6 sm:flex-row sm:items-center">
          <p className="font-sans text-xs uppercase tracking-widest text-muted-foreground">
            &copy; {year} The Chancellor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
