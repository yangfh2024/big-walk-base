import type { Metadata } from "next";
import { CreditedImage } from "@/components/credited-image";
import { OfficialGameplayVideo } from "@/components/official-gameplay-video";
import { TopicCard } from "@/components/topic-card";
import { getAsset } from "@/lib/assets";
import { getPage, pages } from "@/lib/content";
import { siteConfig, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.defaultTitle },
  description: siteConfig.defaultDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: siteUrl,
  },
};

function requireConfiguredPage(path: string) {
  const page = getPage(path);
  if (!page) throw new Error(`Configured page does not exist: ${path}`);
  return page;
}

export default function Home() {
  const home = requireConfiguredPage("/");
  const centers = siteConfig.navigation.map((item) =>
    requireConfiguredPage(item.href),
  );
  const featured = siteConfig.featuredPaths.map(requireConfiguredPage);
  const contentPageCount = pages.filter((page) => page.path !== "/").length;
  const officialGameplayPoster = getAsset(
    "/images/official/big-walk-walkie-talkies.webp",
  );

  const videoGameJsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: siteConfig.gameName,
    url: siteUrl,
    gamePlatform: siteConfig.platform,
    applicationCategory: "Game",
    publisher: { "@type": "Organization", name: siteConfig.publisher },
    description: home.description,
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.siteName,
    url: siteUrl,
    description: siteConfig.defaultDescription,
    publisher: { "@type": "Organization", name: siteConfig.siteName, url: siteUrl },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGameJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />

      <section className="home-hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{siteConfig.tagline}</p>
            <h1>{siteConfig.hero.title}</h1>
            <p>{home.answer}</p>
            <div className="hero-actions">
              <a className="button primary-button" href={siteConfig.hero.primaryActionHref}>{siteConfig.hero.primaryActionLabel}</a>
              <a className="button secondary-button" href={siteConfig.hero.secondaryActionHref}>{siteConfig.hero.secondaryActionLabel}</a>
            </div>
          </div>
          <div className="hero-panel">
            <CreditedImage assetPath={siteConfig.hero.imagePath} priority className="hero-screenshot" />
            <aside className="launch-brief" aria-label={`${siteConfig.gameName} site brief`}>
              <p>Field notes</p>
              <dl>
                <div><dt>Released</dt><dd>August 4, 2026</dd></div>
                <div><dt>Players</dt><dd>2–12 online</dd></div>
                <div><dt>Crossplay</dt><dd>Supported</dd></div>
                <div><dt>Evidence</dt><dd>Tiered by source</dd></div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className="signal-band">
        <div className="shell signal-grid">
          <div><strong>{contentPageCount}</strong><span>focused keyword pages</span></div>
          <div><strong>{centers.length}</strong><span>player-need centers</span></div>
          <div><strong>1</strong><span>primary intent per page</span></div>
        </div>
      </section>

      <OfficialGameplayVideo
        eyebrow="Official gameplay overview"
        title="See what a Big Walk actually feels like"
        description="Watch the official overview to see cooperative exploration, communication tools and puzzle solving in action."
        videoId="G0ez7AP4-GM"
        videoTitle="Big Walk official gameplay overview"
        duration="3:50"
        youtubeUrl="https://youtu.be/G0ez7AP4-GM"
        poster={officialGameplayPoster}
      />

      <section className="shell home-section">
        <div className="section-heading">
          <p>Find your answer</p>
          <h2>Start from the decision in front of you</h2>
          <span>Each center groups pages with a clear, mutually distinct player need.</span>
        </div>
        <div className="center-grid">
          {centers.map((page, index) => (
            <article className="center-link" key={page.path}>
              <span className="center-index">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3><a href={page.path}>{page.section}</a></h3>
                <p>{page.answer}</p>
              </div>
              <a className="center-arrow" href={page.path} aria-label={`Explore ${page.section}`}>→</a>
            </article>
          ))}
        </div>
      </section>

      <section className="shell home-section">
        <div className="section-heading">
          <p>Featured field guides</p>
          <h2>Continue with a specific answer</h2>
        </div>
        <div className="topic-grid">
          {featured.map((page) => <TopicCard key={page.path} page={page} />)}
        </div>
      </section>

      <section className="shell regional-section">
        <div>
          <p className="eyebrow">Editorial policy</p>
          <h2>Facts, interpretation and unknowns stay separate.</h2>
        </div>
        <div>
          <p>Every change-sensitive claim should identify its game version or region and link to the strongest available source.</p>
          <a className="text-link" href={siteConfig.hero.primaryActionHref}>Browse practical guides →</a>
        </div>
      </section>

      <section className="official-cta">
        <div className="shell official-cta-inner">
          <div>
            <p>Need the primary source?</p>
            <h2>Check the official game site before acting on time-sensitive information.</h2>
          </div>
          <a className="button primary-button" href={siteConfig.officialSiteUrl} target="_blank" rel="noreferrer">{siteConfig.officialSiteLabel}</a>
        </div>
      </section>
    </main>
  );
}
