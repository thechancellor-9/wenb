"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

type Headline = { slug: string; title: { rendered: string } }

function plainTitle(value: string) {
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#038;|&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .trim()
}

export function LatestTicker() {
  const [language, setLanguage] = useState<"en" | "hi" | "es" | "ur">("en")
  useEffect(() => {
    const sync = () => { const v = window.localStorage.getItem("chancellor-language"); if (v === "hi" || v === "es" || v === "ur" || v === "en") setLanguage(v) }
    sync(); window.addEventListener("chancellor-language-change", sync); window.addEventListener("storage", sync)
    return () => { window.removeEventListener("chancellor-language-change", sync); window.removeEventListener("storage", sync) }
  }, [])
  const [headlines, setHeadlines] = useState<Array<{ slug: string; title: string }>>([])

  useEffect(() => {
    let active = true
    const wpBase = (process.env.NEXT_PUBLIC_WP_URL || "https://wp.thechancellor.in").replace(/\/$/, "")

    fetch(wpBase + "/wp-json/wp/v2/posts?per_page=12&orderby=date&order=desc&_fields=slug,title")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load latest headlines")
        return response.json() as Promise<Headline[]>
      })
      .then((posts) => {
        if (active) setHeadlines(posts.map((post) => ({ slug: post.slug, title: plainTitle(post.title.rendered) })))
      })
      .catch(() => {
        if (active) setHeadlines([])
      })

    return () => { active = false }
  }, [])

  if (!headlines.length) return null

  return (
    <div className="flex w-full items-stretch overflow-hidden border-b border-foreground bg-[#171717] text-white" aria-label="Latest news" role="region>
      <span aria-hidden="true" className="z-10 flex shrink-0 items-center bg-[#a51f2b] px-4 py-2 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em]">
        Latest
      </span>
      <div className="ticker-mask min-w-0 flex-1 overflow-hidden py-2">
        <div className="ticker-track flex w-max items-center">
          {[0, 1].map((copy) => (
            <div className="flex shrink-0 items-center" key={copy} aria-hidden={copy === 1}>
              {headlines.map((headline) => (
                <Link
                  key={headline.slug}
                  href={"/article/" + headline.slug}
                  tabIndex={copy === 1 ? -1 : 0}
                  className="whitespace-nowrap px-5 font-serif text-sm text-white transition-colors hover:text-[#e7b0b4]"
                >
                  {headline.title}
                  <span className="ml-5 text-[#b32632]" aria-hidden="true">◆</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
