import { birthdaysCelebrated } from "./arogi";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { byId, interview, program } from "./projects";
import { Stage } from "./Stage";
import { useState } from "react";
const chapters = [
  [
    "research",
    "Aviation safety",
    "18 failures in 256 encounters",
    "A ranking model recovered nearly all of them. Removing the quantum layer changed what we could claim about why it worked.",
    "Replay an encounter",
  ],
  [
    "flood",
    "Photonic computing",
    "When the rain keeps coming",
    "Eight monitoring stations in Telangana and Odisha. Two photons in a simulated circuit. One question about how well a model can recognize flood risk on future dates.",
    "Compare the models",
  ],
  [
    "setmind",
    "Audio engineering",
    "The next downbeat",
    "Two tracks can share a tempo and still sound wrong together. SETMIND plans the handoff around key, energy and the start of a musical phrase.",
    "See the transition",
  ],
];
export function Chapters() {
  return (
    <section className="chapters">
      {chapters.map(([id, label, title, copy, cta]) => (
        <article key={id} className={"chapter chapter-" + id}>
          <div className="chapterCopy">
            <small>{label}</small>
            <h2>{title}</h2>
            <p>{copy}</p>
            <Link to={byId[id].path} className="inkLink">
              {cta}
              <ArrowUpRight />
            </Link>
          </div>
          <Stage project={byId[id]} />
        </article>
      ))}
      <section className="spread woven">
        <div>
          <h2>From the archive</h2>
          <Link className="inkLink" to="/creations">
            All projects <ArrowUpRight />
          </Link>
        </div>
        <div className="folio">
          {["nocap", "venue", "crishirt"].map((id) => (
            <Link key={id} to={byId[id].path}>
              <div className={"plate plate-" + id}>
                <img
                  loading="lazy"
                  src={byId[id].gallery[0]}
                  alt={byId[id].title}
                />
              </div>
              <h3>{byId[id].title} ↗</h3>
              <p>{byId[id].question}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="field">
        <div className="fieldPhotos">
          <img
            src="/assets/base44/db78ec032_image.png"
            alt="Bhargav with President Droupadi Murmu"
            loading="lazy"
          />
          <img
            loading="lazy"
            src="/assets/projects/arogi-mun-linkedin-1.jpg"
            alt="Bhargav speaking at Arogí MUN"
          />
        </div>
        <div>
          <small>Community work</small>
          <h2>The Arogí Foundation</h2>
          <p>
            We’ve celebrated {birthdaysCelebrated} birthdays through Arogí. As we got to know the children, our work
            grew to include digital literacy, career counseling and a
            student-led Model UN.
          </p>
          <Link className="inkLink" to="/work/arogi">
            Inside Arogí <ArrowUpRight />
          </Link>
        </div>
      </section>
      <section className="dispatch woven">
        <h2>Research & writing</h2>
        <a href={program}>
          <span>IEEE ICTAI 2026</span>Do Hybrid Quantum Components Improve
          Rare-Event Failure Ranking?
          <ArrowUpRight />
        </a>
        <a href={interview}>
          <span>Great Companies</span>How the foundation grew beyond birthday
          celebrations
          <ArrowUpRight />
        </a>
        <Link to="/experience">
          <span>Penn State</span>Teaching discrete mathematics to a class of 170
          <ArrowUpRight />
        </Link>
      </section>
    </section>
  );
}
const explanations = {
  research: [
    "The cost of finding one failure",
    "The direct quantum search used 400 simulator calls and 1,843,200 measured circuit shots per seed. Repeated queries meant it visited just 37.8 distinct states on average. Ranking the same objective classically at those distinct-state budgets found 4.3 failures on average, compared with 3.5 for the quantum search.",
    "The final analysis corrected the ordering of measured bits. An exhaustive check now verifies agreement between the circuit objective and its classical implementation on all 256 basis states.",
  ],
  setmind: [
    "The handoff between tracks",
    "At 120 beats per minute, a four-beat bar lasts two seconds. At 126 BPM, the next bar arrives about 95 milliseconds earlier. Over eight bars, that small difference becomes nearly a second.",
    "A performer can line up the first beat and still hear the tracks drift. The mixer adjusts playback rate before fading between tracks. This example isolates tempo, leaving key and phrase selection to the rest of the planner.",
  ],
  arogi: [
    "What a birthday made possible",
    "When volunteers returned after a birthday, children began asking them about school, computers and work. Those conversations shaped our next programs.",
    "The team grew to more than 60 volunteers. Across 150-plus projects we raised more than $5,000. GuideBot grew out of the same question about access to individual career guidance.",
  ],
  crishirt: [
    "The difference between a picture and a print",
    "The same graphic can disappear on charcoal fabric or look boxed in on a white shirt. Background cleanup and contrast checks matter before a customer gets to the cart.",
    "The studio pairs generated graphics with virtual try-ons. Switching garment type helps a shopper judge scale, while personalized styling suggests alternatives if the print and fabric compete.",
  ],
  aviationai: [
    "Why count trays and people separately?",
    "A lane may have passengers waiting while trays are unavailable. Another may have trays ready but no passengers approaching. A count of people alone gives an incomplete picture of both cases.",
    "The proposal combines these signals before recommending another bay. A useful field test would compare waiting time, lane utilization and staff interventions under similar passenger volumes.",
  ],
  mun: [
    "What the delegates never saw",
    "Before the debate, the team made more than 100 venue calls and held over 100 school outreach conversations. Securing a venue was only the first dependency. School commitments affected room assignments, committee size and staffing.",
    "Once debate started, a team of more than 50 volunteers coordinated rooms, placards, messages and awards while the executive board ran the committees.",
  ],
  flood: [
    "What the test measured",
    "The model selection process kept the final chronological period separate until the architecture, training duration and thresholds were fixed. That matters because adjacent weather observations often carry information about the same storm.",
    "Five runs of the selected model had higher mean F1 than a similarly sized classical network. These results apply to the data and split used here. They do not establish a general advantage for photonic models.",
  ],
  nocap: [
    "Three different kinds of evidence",
    "A DOI can resolve to a real article while the cited paragraph still says something different. A signed photograph can establish where a file originated while leaving the interpretation open.",
    "The review workflow keeps these checks separate. Publication identity, claim support and source provenance stay visible to the people responsible for the final decision.",
  ],
  venue: [
    "A second route through the gate",
    "The prototype brings together a mobile ticket, live gate conditions and kiosk verification. The camera service supplies congestion information while a separate service handles enrollment and verification.",
    "The QR fallback matters for someone who cannot use the camera flow. Both paths lead back to the same ticketing task.",
  ],
  guidebot: [
    "Beyond the first answer",
    "Career guidance involves a sequence of choices. A student may know a favorite subject but have little information about which courses or occupations connect to it.",
    "The pilot focused on making that first conversation available. The wider study asks whether students can access the tool and how useful they find the guidance.",
  ],
};
export function Notes({ id }) {
  const [title, one, two] = explanations[id];
  const [sync, set] = useState(false);
  return (
    <section className="essay woven">
      <h2>{title}</h2>
      <div>
        <p>{one}</p>
        <p>{two}</p>
        {id === "research" && (
          <>
            <a
              className="inkLink"
              href={
                byId.research.link + "/blob/main/docs/CAMERA_READY_CHANGES.md"
              }
            >
              Read the correction record ↗
            </a>
            <a className="inkLink" href={program}>
              IEEE conference program ↗
            </a>
          </>
        )}
        {id === "arogi" && (
          <>
            <Link className="inkLink" to="/work/guidebot">
              Read about GuideBot ↗
            </Link>
            <a href={interview} className="inkLink">
              Founder interview ↗
            </a>
          </>
        )}
        {id === "setmind" && (
          <>
            <div className={"beats " + (sync ? "matched" : "")}>
              <span>120 BPM</span>
              <i />
              <span>{sync ? "120 BPM" : "126 BPM"}</span>
              <i />
            </div>
            <button
              className="inkLink"
              aria-pressed={sync}
              onClick={() => set(!sync)}
            >
              {sync ? "Restore original tempo" : "Match the tempos"}
            </button>
            <a
              className="inkLink"
              href="https://github.com/Bhargav072007/SETMIND"
            >
              Source code ↗
            </a>
          </>
        )}
        {id === "flood" && (
          <table>
            <caption>
              Chronological test, five runs. Mean ± standard deviation.
            </caption>
            <thead>
              <tr>
                <th>Metric</th>
                <th>MerLin</th>
                <th>Classical MLP</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["F1", "0.820 ± 0.017", "0.786 ± 0.032"],
                ["Precision", "0.831 ± 0.081", "0.739 ± 0.082"],
                ["ROC AUC", "0.982 ± 0.002", "0.977 ± 0.004"],
              ].map((r) => (
                <tr key={r[0]}>
                  {r.map((c) => (
                    <td key={c}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
