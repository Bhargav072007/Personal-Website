import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="wrap woven">
      <Link className="monogram" to="/">
        BM
      </Link>
      <Link to="/experience">Experience</Link>
      <Link to="/honors">Honors</Link>
      <a href="/assets/resume/updated-resume.pdf">Résumé ↗</a>
      <a href="mailto:m.sribhargav2007@gmail.com">Email me ↗</a>
      <a href="/assets/aircraft-credit.txt">A350 by amvlab ↗</a>
    </footer>
  );
}
