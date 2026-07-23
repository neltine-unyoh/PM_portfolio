import "./About.css";
import HeroImage from "../../../assets/images/me1.png";

const About = () => {
  return (
    <section className="about">

      <div className="about-container">

        {/* LEFT */}

        <div className="about-image">

          <img
            src={HeroImage}
            alt="Neltine Unyoh"
          />

        </div>

        {/* RIGHT */}

        <div className="about-content">

          <span className="about-label">
            ABOUT ME
          </span>

          <h2>
            Curiosity is my favourite
            product framework.
          </h2>

          <p>
            My journey into Product Management started with software
            engineering, but I quickly realised that writing code was
            only one part of solving problems.
          </p>

          <p>
            Today, I enjoy understanding users, questioning
            assumptions, prioritising what matters, and collaborating
            with designers and engineers to build products that create
            meaningful impact.
          </p>

          <p>
            I believe great products aren't built by having all the
            answers. They're built by asking better questions,
            validating ideas, and making thoughtful decisions backed
            by evidence.
          </p>

          <div className="about-skills">

            <span>Product Discovery</span>

            <span>Strategy</span>

            <span>User Research</span>

            <span>Roadmapping</span>

            <span>AI Products</span>

            <span>Cross-functional Leadership</span>

          </div>

        </div>

      </div>

    </section>
  );
};

export default About;