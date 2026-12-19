import { useEffect } from "react";
import PageShell from "../components/shell/PageShell";
import Opening from "../studio/Opening";
import ProjectsSection from "../components/ProjectsSection";
import AffiliationsStrip from "../components/AffiliationsStrip";
import { setPageMeta } from "@/lib/meta";
import { Jump, ObjectView } from "@/studio/Edition";
import { BIRTHDAYS_CELEBRATED } from "@/data/site";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export default function Home() {
  useEffect(
    () =>
      setPageMeta(
        "Bhargav Malluvajhula",
        "Research on rare-failure discovery, VerRes, and The Arogí Foundation (430 birthdays celebrated).",
      ),
    [],
  );
  return (
    <PageShell className="!pt-0">
      <Opening />
      <section className="folio spread insight" id="research">
        <div>
          <p className="eyebrow">Flight research</p>
          <h2>
            What did the circuit <em>change?</em>
          </h2>
          <p>
            I ran the search again without the quantum circuit. The model still
            found almost every failure within 50 evaluations. The training
            labels explained the gain.
          </p>
          <Jump to="/research">Explore the research</Jump>
        </div>
        <ObjectView name="benchmark" />
      </section>
      <ProjectsSection />
      <section className="impact" id="community">
        <div className="folio spread">
          <figure>
            <img
              loading="lazy"
              src="/assets/base44/db78ec032_image.png"
              alt="Bhargav meeting President Droupadi Murmu"
            />
            <figcaption>Rashtrapati Bhavan, January 2024</figcaption>
          </figure>
          <div>
            <p className="eyebrow">The Arogí Foundation</p>
            <h2>
              {BIRTHDAYS_CELEBRATED}
              <em> birthdays</em>
            </h2>
            <p>
              I founded Arogí in 2023. Our volunteers celebrate birthdays with
              children in orphanages, run career workshops and bring students
              together for Model UN.
            </p>
            <Jump to="/creations/arogi-foundation">Inside Arogí</Jump>
          </div>
        </div>
      </section>
      <AffiliationsStrip />
      <section className="folio directory">
        {["About", "Experience", "Honors", "Contact"].map((label, i) => (
          <Link key={label} to={"/" + label.toLowerCase()}>
            <span>{label}</span>
            <small>
              {
                [
                  "My story and current work",
                  "Teaching, research and leadership",
                  "Awards and original certificates",
                  "Get in touch and read recommendations",
                ][i]
              }
            </small>
            <ArrowUpRight />
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
