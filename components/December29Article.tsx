import Image from "next/image";
import Link from "next/link";
import TocSync from "@/components/TocSync";
import { site } from "@/lib/site";
import type { December29Article as Article, December29Block } from "@/lib/december29-blog";

function renderInline(text: string) {
  const parts: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a key={key++} href={match[2]}>
        {match[1]}
      </a>,
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function ConsultationBanner({
  block,
}: {
  block: Extract<December29Block, { type: "cta" }>;
}) {
  return (
    <aside
      className="owner-sheet-banner vam-banner"
      data-article-banner
      data-position={block.position}
      aria-label="Free consultation"
    >
      <div className="article-banner-panel owner-sheet-banner-panel">
        <div className="owner-sheet-banner-copy">
          <p className="owner-sheet-banner-eyebrow">{block.eyebrow}</p>
          <p className="owner-sheet-banner-title">{block.title}</p>
        </div>
        <a
          className="owner-sheet-banner-button article-cta-button"
          href="/contact-us"
        >
          {block.label}
        </a>
      </div>
    </aside>
  );
}

export default function December29Article({ article }: { article: Article }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: "https://" + site.domain + article.thumbnail,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: site.brand },
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: "https://" + site.domain + "/blog/" + article.slug,
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://" + site.domain,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://" + site.domain + "/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: "https://" + site.domain + "/blog/" + article.slug,
      },
    ],
  };

  return (
    <>
      <TocSync />
      <section className="section vam-article-page">
        <div className="wrap">
          <header className="vam-article-hero owner-split-hero">
            <div className="vam-hero-copy">
              <p className="eyebrow vam-breadcrumb">
                <Link href="/">Home</Link> / <Link href="/blog">Blog</Link> /{" "}
                {article.category}
              </p>
              <h1>{article.title}</h1>
              <p className="lede">{article.excerpt}</p>
              <p className="vam-byline">
                {article.author} ·{" "}
                <time dateTime={article.publishedAt}>
                  Published {article.visibleDate}
                </time>
              </p>
            </div>
            <div className="vam-hero-media">
              <Image
                src={article.thumbnail}
                alt={article.title}
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1023px) 100vw, 420px"
              />
            </div>
          </header>

          <details className="vam-mobile-toc">
            <summary>On this page</summary>
            <nav aria-label="Mobile table of contents">
              <ol>
                {article.toc.map((item) => (
                  <li
                    key={item.id}
                    className={item.level === 3 ? "vam-toc-sub" : undefined}
                  >
                    <a href={"#" + item.id}>{item.label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>

          <div className="vam-article-layout">
            <article className="prose vam-article-body" data-article-body>
              {article.blocks.map((block, index) => {
                if (block.type === "h2") {
                  return (
                    <h2 key={block.id} id={block.id}>
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === "h3") {
                  return (
                    <h3 key={block.id} id={block.id}>
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === "ul") {
                  return (
                    <ul key={"list-" + index}>
                      {block.items.map((item) => (
                        <li key={item}>{renderInline(item)}</li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === "cta") {
                  return (
                    <ConsultationBanner
                      key={"cta-" + block.position}
                      block={block}
                    />
                  );
                }
                return <p key={"p-" + index}>{renderInline(block.text)}</p>;
              })}
            </article>

            <aside className="vam-article-sidebar" aria-label="Article sidebar">
              <nav className="article-toc vam-toc" aria-label="Table of contents">
                <p className="eyebrow">On this page</p>
                <ol>
                  {article.toc.map((item) => (
                    <li
                      key={item.id}
                      className={item.level === 3 ? "vam-toc-sub" : undefined}
                    >
                      <a href={"#" + item.id}>{item.label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="vam-sidebar-cta">
                <p className="vam-sidebar-kicker">
                  Need help with client follow-up?
                </p>
                <p>Plan a steady success rhythm with one clear owner.</p>
                <a
                  className="owner-sheet-banner-button vam-sidebar-button article-cta-button"
                  href="/contact-us"
                >
                  Book a free consultation
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </>
  );
}
