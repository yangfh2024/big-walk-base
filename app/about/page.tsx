import type { Metadata } from "next";
import { siteName } from "@/lib/site";

export const metadata: Metadata = { title: "About", description: `How ${siteName} researches Big Walk guides and keeps official facts separate from community evidence.` };

export default function AboutPage() {
  return <main className="shell trust-page"><p className="eyebrow">About the field guide</p><h1>Independent answers, visible evidence.</h1><p>Big Walk Base is an independent fan resource for Big Walk players. It is not affiliated with House House or Panic.</p><h2>How we research</h2><p>Platform, release, multiplayer, pricing and technical claims begin with official developer, publisher and storefront sources. Established editorial walkthroughs supplement puzzle coverage. Community evidence is labeled and uncertainty remains visible instead of being filled with guesses.</p><h2>How pages are reviewed</h2><p>Each guide shows an evidence status and review date. Time-sensitive pages are re-checked after announcements, store changes and patches.</p></main>;
}
