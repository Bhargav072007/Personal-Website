import TimelineSection from "../components/TimelineSection";
import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function Experience() {
  useEffect(() => setPageMeta('Experience · Bhargav Malluvajhula', 'Research, teaching, leadership and internship timeline.'), []);
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <header className="mx-auto max-w-6xl px-5 pt-10 sm:px-6 lg:px-8 lg:pt-14">
          <p className="eyebrow">Experience</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">Research, teaching and <span className="italic text-saffron">leadership</span></h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">Each role links to the work behind it. Dates follow my résumé; where sources disagree, the site says so.</p>
        </header>
        <TimelineSection />
      </div>
    </PageShell>
  );
}