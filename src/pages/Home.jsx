import { useEffect } from "react";
import PageShell from "../components/shell/PageShell";
import Opening from "../studio/Opening";
import MetricsSection from "../components/MetricsSection";
import AffiliationsStrip from "../components/AffiliationsStrip";
import WhatIBuild from "../components/WhatIBuild";
import WorkIndex from "../components/home/WorkIndex";
import LinkedInSection from "../components/LinkedInSection";
import RecommendationsSection from "../components/RecommendationsSection";
import ContactSection from "../components/ContactSection";
import { CommunityPreview, ExperiencePreview, RecognitionPreview, ResearchPreview, VerresPreview } from "../components/home/HomeSections";
import { setPageMeta } from "@/lib/meta";

export default function Home() {
  useEffect(() => setPageMeta("Bhargav Malluvajhula", "Research on rare-failure discovery, VerRes, and The Arogí Foundation (430 birthdays celebrated)."), []);
  return (
    <PageShell className="!pt-0">
      <Opening />
      <ResearchPreview />
      <VerresPreview />
      <WorkIndex />
      <CommunityPreview />
      <MetricsSection />
      <WhatIBuild />
      <AffiliationsStrip />
      <ExperiencePreview />
      <RecognitionPreview />
      <LinkedInSection />
      <RecommendationsSection />
      <ContactSection />
    </PageShell>
  );
}
