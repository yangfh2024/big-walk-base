import { getRelatedPages, type PageContent } from "@/lib/content";
import { getSectionPath, siteConfig, siteName, siteUrl, updatedAt, updatedAtLabel } from "@/lib/site";
import { TopicCard } from "./topic-card";
import { CreditedImage } from "./credited-image";

export function ArticlePage({ page }: { page: PageContent }) {
  const relatedPages = getRelatedPages(page);
  const parentPath = getSectionPath(page.section);
  const isHub = parentPath === page.path;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.title,
    description: page.description,
    dateModified: updatedAt,
    datePublished: updatedAt,
    mainEntityOfPage: `${siteUrl}${page.path}`,
    author: { "@type": "Organization", name: siteName, url: siteUrl },
    publisher: { "@type": "Organization", name: siteName, url: siteUrl },
  };

  const breadcrumbItems = [
    { name: "Home", item: siteUrl },
    ...(!isHub && parentPath
      ? [{ name: page.section, item: `${siteUrl}${parentPath}` }]
      : []),
    { name: page.title, item: `${siteUrl}${page.path}` },
  ];

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <main>
        <article>
          <header className="article-hero shell">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              {!isHub && parentPath ? <><span>/</span><a href={parentPath}>{page.section}</a></> : null}
            </nav>
            <div className="article-kicker">
              <span>{page.pageType}</span>
              <span>Evidence: {page.evidenceStatus}</span>
            </div>
            <h1>{page.title}</h1>
            <p className="article-lede">{page.answer}</p>
            <div className="article-date">Reviewed {page.reviewedAt} · Site updated {updatedAtLabel}</div>
          </header>

          {page.heroImagePath ? (
            <div className="shell article-cover">
              <CreditedImage assetPath={page.heroImagePath} priority className="article-screenshot" />
            </div>
          ) : null}

          <section className="fact-band" aria-label="Key facts">
            <div className="shell fact-grid">
              {page.facts.map((fact) => (
                <div key={fact.label}>
                  <span>{fact.label}</span>
                  <strong>{fact.value}</strong>
                </div>
              ))}
            </div>
          </section>

          <div className="shell article-layout">
            <div className="article-body">
              {page.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets ? (
                    <ul className="check-list">
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  ) : null}
                </section>
              ))}

              <section className="faq-section">
                <h2>Frequently asked questions</h2>
                <div className="faq-list">
                  {page.faqs.map((faq) => (
                    <details key={faq.question}>
                      <summary>{faq.question}</summary>
                      <p>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>

            <aside className="source-panel">
              <h2>Evidence and sources</h2>
              <p>{page.status} Global and regional information is labeled separately. Check primary sources before making a purchase or account decision.</p>
              <ol>
                {page.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.title} <span className="source-kind">{source.kind} · Tier {source.tier}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </aside>
          </div>

          <section className="related-section shell">
            <div className="section-heading">
              <p>Keep exploring</p>
              <h2>Related {siteConfig.gameName} guides</h2>
            </div>
            <div className="topic-grid compact-grid">
              {relatedPages.map((relatedPage) => <TopicCard key={relatedPage.path} page={relatedPage} />)}
            </div>
          </section>
        </article>
      </main>
    </>
  );
}
