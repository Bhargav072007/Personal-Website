import AboutIntro from "../components/AboutIntro";
import WhatIBuild from "../components/WhatIBuild";
import FocusAreas from "../components/FocusAreas";
import CurrentFocus from "../components/CurrentFocus";
import AboutStory from "../components/AboutStory";
import MetricsSection from "../components/MetricsSection";
import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function About() {
  useEffect(() => setPageMeta('About · Bhargav Malluvajhula', 'Biography, focus areas and current work of Bhargav Malluvajhula.'), []);
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <AboutIntro />
        <WhatIBuild compact />
        <MetricsSection />
        <FocusAreas />
        <AboutStory />
        <CurrentFocus />
      </div>
    </PageShell>
  );
}
