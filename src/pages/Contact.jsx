import LinkedInSection from "../components/LinkedInSection";
import RecommendationsSection from "../components/RecommendationsSection";
import ContactSection from "../components/ContactSection";
import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function Contact() {
  useEffect(() => setPageMeta('Contact · Bhargav Malluvajhula', 'Email, LinkedIn, résumé and recommendations.'), []);
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <header className="mx-auto max-w-6xl px-5 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Let&apos;s <span className="italic text-saffron">talk</span></h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Email is the fastest way to reach me. My résumé, LinkedIn highlights and recommendations are below.</p>
        </header>
        <ContactSection />
        <LinkedInSection />
        <RecommendationsSection />
      </div>
    </PageShell>
  );
}