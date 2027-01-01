import Link from "next/link"
import { WPImage } from "@/components/wp-image"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ListCard } from "@/components/article-card"
import {
  getPostBySlug,
  getCategoryBySlug,
  getPosts,
  formatDate,
} from "@/lib/wordpress"

export const dynamic = "force-dynamic"

function removeDesignSuggestions(content: string) {
  // Editorial production notes are appended after the article; remove the
  // complete section beginning at its Design Suggestions heading.
  const heading = /<h[1-6]\b[^>]*>[\s\S]*?Design\s+Suggestions\s*:?[^<]*<\/h[1-6]>/i.exec(content)
  return heading ? content.slice(0, heading.index) : content
}

function prepareArticleBody(content: string, authorName: string) {
  const paragraphs = [...content.matchAll(/<p\b[^>]*>[\s\S]*?<\/p>/gi)]
  const plainText = (html: string) =>
    html.replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&#8217;|&rsquo;/gi, "'")
      .replace(/\s+/g, " ").trim()
  const normalize = (value: string) =>
    value.replace(/[^\p{L}\p{N}]+/gu, "").toLowerCase()

  const author = normalize(authorName)
  // The WordPress body can repeat the headline first, then the byline.
  // Find the standalone uppercase byline near the beginning, not just p[0].
  const bylineIndex = paragraphs.slice(0, 5).findIndex(([html]) => {
    const value = plainText(html)
    const normalized = normalize(value)
    const standaloneUppercase =
      value.length > 0 &&
      value.length <= 100 &&
      value === value.toLocaleUpperCase() &&
      /\p{L}/u.test(value)
    return normalized === author || standaloneUppercase
  })

  const target = bylineIndex >= 0 ? paragraphs[bylineIndex + 1] : paragraphs[0]
  if (!target) return content

  const original = target[0]
  const marked = original.replace(/^<p\b([^>]*)>/i, (_match, attrs) => {
    const cleanAttrs = attrs.replace(/\sclass=(["']).*?\1/i, "")
    return `<p${cleanAttrs} class="article-opening-paragraph">`
  })
  return content.replace(original, marked)
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getPostBySlug(slug)
  if (!article) return { title: "Story not found" }
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      images: article.imageUrl ? [{ url: article.imageUrl }] : undefined,
    },
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getPostBySlug(slug)
  if (!article) notFound()

  // Related stories from the same section.
  let related = [] as Awaited<ReturnType<typeof getPosts>>["articles"]
  if (article.categorySlug) {
    const category = await getCategoryBySlug(article.categorySlug)
    if (category) {
      const { articles } = await getPosts({
        categoryId: category.id,
        perPage: 5,
        exclude: [article.id],
      })
      related = articles.slice(0, 4)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} aria-label="Main content" className="flex-1">
        <article aria-labelledby="article-title" className="mx-auto max-w-3xl px-4 py-10">
          {/* Header */}
          <header>
            {article.categorySlug && (
              <Link
                href={`/category/${article.categorySlug}`}
                className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent hover:underline"
              >
                {article.categoryName}
              </Link>
            )}
            <h1 id="article-title" className="mt-3 text-balance font-serif text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl">
              {article.title}
            </h1>
            {article.excerpt && (
              <p className="mt-5 text-pretty font-serif text-xl leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-border py-4">
              <p className="font-sans text-sm text-foreground">
                By{" "}
                {article.authorSlug ? (
                  <Link
                    href={`/author/${article.authorSlug}`}
                    className="font-bold uppercase tracking-wide"
                  >
                    {article.authorName}
                  </Link>
                ) : (
                  <span className="font-bold uppercase tracking-wide">{article.authorName}</span>
                )}
              </p>
              <span className="text-muted-foreground" aria-hidden="true">
                &middot;
              </span>
              <time
                dateTime={article.date}
                className="font-sans text-sm text-muted-foreground"
              >
                {formatDate(article.date)}
              </time>
            </div>
          </header>

          {/* Featured image */}
          {article.imageUrl && (
            <figure className="mt-8">
              <WPImage
                src={article.imageUrl}
                alt={article.imageAlt || article.imageCaption || article.title}
                className="h-auto w-full object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 768px"
              />
              {article.imageCaption && (
                <figcaption className="mt-2 font-sans text-xs text-muted-foreground">
                  {article.imageCaption}
                </figcaption>
              )}
            </figure>
          )}

          {/* Body */}
          <div
            className={`article-body mt-8${article.title.startsWith("Dr. Syama Prasad Mookerjee: The Sentinel of Bharat’s Territorial & Civilisational Unity") ? " article-body-mookerjee" : ""}`}
            dangerouslySetInnerHTML={{ __html: prepareArticleBody(article.slug === "mata-kheer-bhawani-where-the-goddess-speaks-in-colours" ? removeDesignSuggestions(article.content) : article.content, article.authorName).replace(/<img\b[^>]*>/gi, (tag) => { const withAlt = /\balt\s*=/i.test(tag) ? tag : tag.replace(/<img\b/i, '<img alt=""'); return /\bloading\s*=/.test(withAlt) ? withAlt : withAlt.replace(/<img\b/i, '<img loading="lazy" decoding="async"') }) }}
          />

          {/* Tags */}
          {article.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-6">
              <span className="font-sans text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Filed under
              </span>
              {article.tags.map((t) => (
                <span
                  key={t.slug}
                  className="border border-border px-2.5 py-1 font-sans text-xs text-foreground"
                >
                  {t.name}
                </span>
              ))}
            </div>
          )}
        </article>

        {/* Related */}
        {related.length > 0 && (
          <section aria-labelledby="related-stories-heading" className="border-t-2 border-foreground bg-secondary">
            <div className="mx-auto max-w-3xl px-4 py-10">
              <h2 id="related-stories-heading" className="mb-4 font-serif text-2xl font-bold text-foreground">
                More from {article.categoryName}
              </h2>
              <div className="flex flex-col divide-y divide-border">
                {related.map((a) => (
                  <ListCard key={a.id} article={a} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}
