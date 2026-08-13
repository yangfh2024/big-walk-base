import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy and optional analytics policy for Big Walk Base." };

export default function PrivacyPage() {
  return <main className="shell trust-page"><p className="eyebrow">Privacy</p><h1>Privacy policy</h1><p>Big Walk Base does not require an account and does not collect form submissions in this version.</p><h2>Optional analytics</h2><p>Google Analytics 4 and Microsoft Clarity load only when valid project identifiers are provided through deployment environment variables. When they are not configured, the site does not emit those analytics scripts. If enabled later, those providers may process device and usage information under their own policies.</p><h2>Outbound links</h2><p>Official stores, publisher pages, editorial sites and community pages have separate privacy practices. Review their policies before continuing.</p></main>;
}
