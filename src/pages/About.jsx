import { birthdaysCelebrated } from "../studio/arogi";
import Navbar from "../components/Navbar";
import AboutIntro from "../components/AboutIntro";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
export default function About() {
  return (
    <>
      <Navbar />
      <main>
        <AboutIntro />
        <div className="wrap chapters">
          <section className="field woven">
            <div className="fieldPhotos">
              <img
                src="/assets/base44/389aba964_image.png"
                alt="Speaking at a conference"
              />
              <img
                src="/assets/base44/ab81c3d30_image.png"
                alt="With colleagues at an event"
              />
            </div>
            <div>
              <small>Bengaluru</small>
              <h2>My first team was a group of volunteers.</h2>
              <p>
                Since I started The Arogí Foundation in April 2023, we’ve
                celebrated {birthdaysCelebrated} birthdays with children in care. Volunteers helped
                turn those visits into workshops on coding and digital literacy.
                We also started talking with students about what they might
                study next.
              </p>
              <Link to="/work/arogi" className="inkLink">
                The foundation <ArrowUpRight />
              </Link>
            </div>
          </section>
          <section className="chapter">
            <div>
              <small>State College, Pennsylvania</small>
              <h2>Teaching a proof, one step at a time.</h2>
              <p>
                At Penn State I study computer science and help teach CMPSC 360,
                a discrete mathematics course with 170 students. My week
                includes recitations, practice homework feedback and office
                hours on induction, recurrence relations and proofs.
              </p>
              <Link to="/experience" className="inkLink">
                Research and teaching <ArrowUpRight />
              </Link>
            </div>
            <img
              className="journalPhoto"
              src="/assets/base44/0e48e723b_image.png"
              loading="lazy"
              alt="A clipping from The Daily Collegian"
            />
          </section>
          <section className="dispatch woven">
            <h2>More about my work</h2>
            <Link to="/honors">
              <span>Recognition</span>Awards, presentations and credentials
              <ArrowUpRight />
            </Link>
            <Link to="/work/guidebot">
              <span>Counseling</span>How students use GuideBot
              <ArrowUpRight />
            </Link>
            <Link to="/contact">
              <span>Contact</span>Get in touch
              <ArrowUpRight />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
