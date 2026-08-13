import { primaryNavigation, siteConfig, siteName } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <a className="wordmark footer-wordmark" href="/">
            <span className="wordmark-mark" aria-hidden="true">{siteConfig.siteMark}</span>
            <span>{siteName}</span>
          </a>
          <p>{siteConfig.footerDescription}</p>
        </div>
        <nav aria-label="Footer navigation">
          {primaryNavigation.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
          <a href="/about/">About</a>
          <a href="/contact/">Contact</a>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Terms</a>
        </nav>
      </div>
      <div className="shell legal-copy">
        <p>{siteConfig.legalNotice}</p>
        <p>© {new Date(`${siteConfig.updatedAt}T00:00:00Z`).getUTCFullYear()} {siteName}</p>
      </div>
    </footer>
  );
}
