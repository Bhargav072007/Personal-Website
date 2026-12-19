import { Cover, Jump } from "@/studio/Edition";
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
        <Cover
          name="armillary"
          label="Experience"
          title={
            <>
              Inside the lab <em>and beyond</em>
            </>
          }
        >
          <p>
            At Penn State, I help students work through discrete mathematics.
            Outside the classroom, I study flight safety and lead The Arogí
            Foundation.
          </p>
          <Jump to="/about">More about me</Jump>
        </Cover>
        <TimelineSection />
      </div>
    </PageShell>
  );
}
