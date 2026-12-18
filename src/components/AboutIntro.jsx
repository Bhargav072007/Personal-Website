import { Link } from "react-router-dom";
export default function AboutIntro() {
  return (
    <section className="wrap study">
      <div className="studyIntro">
        <div>
          <h1>About me</h1>
          <p>
            I study computer science at Penn State. My research asks how
            engineers can find rare failures in autonomous aviation before a
            system ever flies.
          </p>
          <p>
            I also lead AviationAI and founded The Arogí Foundation. A lot of my
            work there happens away from a screen, from organizing volunteers to
            helping students explore careers.
          </p>
          <Link className="inkLink" to="/experience">
            My experience →
          </Link>
        </div>
        <img
          className="bioPhoto"
          alt="Bhargav Malluvajhula"
          src="/assets/base44/bhargav-about-image.jpeg"
        />
      </div>
    </section>
  );
}
