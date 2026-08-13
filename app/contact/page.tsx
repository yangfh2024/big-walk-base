import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact", description: "Contact status and correction policy for Big Walk Base." };

export default function ContactPage() {
  return <main className="shell trust-page"><p className="eyebrow">Contact</p><h1>Corrections are welcome.</h1><p>A public contact inbox has not been configured yet. This page will publish the correction channel when it is available.</p><h2>What to include</h2><p>For a correction, identify the page URL, the disputed sentence, a primary source, its publication date, and the game version or platform involved. This prevents unsourced tips from silently replacing verified information.</p></main>;
}
