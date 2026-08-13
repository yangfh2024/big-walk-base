import { siteConfig } from "@/lib/site";

export default function NotFound() {
  return (
    <main className="not-found shell">
      <p className="eyebrow">Route not found</p>
      <h1>This guide path does not exist.</h1>
      <p>The page may have moved, or the address may be incomplete. Return to the guide index and choose another route.</p>
      <a className="button primary-button" href="/">Return to {siteConfig.siteName}</a>
    </main>
  );
}
