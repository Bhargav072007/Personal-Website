
import TimelineSection from "../components/TimelineSection";
import PageShell from "../components/shell/PageShell";
import { useEffect } from "react";
import { setPageMeta } from "@/lib/meta";

export default function Experience() {
  useEffect(
    () =>
      setPageMeta(
        "Experience · Bhargav Malluvajhula",
        "Research, teaching, leadership and internship timeline.",
      ),
    [],
  );
  return (
    <PageShell className="!pt-0">
      <div className="pt-20">
        <TimelineSection />
      </div>
    </PageShell>
  );
}
