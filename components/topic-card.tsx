import type { PageContent } from "@/lib/content";

export function TopicCard({ page }: { page: PageContent }) {
  return (
    <article className="topic-card">
      <div className="topic-card-meta">
        <span>{page.pageType}</span>
        <span>{page.section}</span>
      </div>
      <h3><a href={page.path}>{page.title}</a></h3>
      <p>{page.description}</p>
      <a className="text-link" href={page.path}>Read the guide <span aria-hidden="true">→</span></a>
    </article>
  );
}
