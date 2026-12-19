import { Cover, ContactLinks } from "@/studio/Edition";
import LinkedInSection from "../components/LinkedInSection";
import RecommendationsSection from "../components/RecommendationsSection";

import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function Contact() {
  useEffect(
    () =>
      setPageMeta(
        "Contact · Bhargav Malluvajhula",
        "Email, LinkedIn, résumé and recommendations.",
      ),
    [],
  );
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <Cover
          name="letter"
          label="Contact"
          title={
            <>
              Let’s <em>talk</em>
            </>
          }
        >
          <p>
            Working on flight safety, building a tool for researchers or
            planning a community project? Email is the quickest way to reach me.
          </p>
          <ContactLinks />
        </Cover>
        <LinkedInSection />
        <RecommendationsSection />
      </div>
    </PageShell>
  );
}
