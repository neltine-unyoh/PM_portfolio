import { useState } from "react";
import "./About.css";
import { aboutSections } from "./aboutData";

function AboutSection() {
  const [active, setActive] = useState("story");

  const current = aboutSections.find(
    (section) => section.id === active
  );

  return (
    <section className="about-section">

      <div className="container">

        <div className="section-header">

          <p className="section-eyebrow">
            Beyond the Resume
          </p>

          <h2>
            Learn how I think.
          </h2>

        

        </div>

        <div className="about-layout">

          <aside className="sidebar">

            {aboutSections.map((section) => (

              <button
                key={section.id}
                onClick={() => setActive(section.id)}
                className={
                  active === section.id ? "active" : ""
                }
              >

                {section.label}

              </button>

            ))}

          </aside>

          <div className="content-card">

            <span className="content-subtitle">
              {current.subtitle}
            </span>

            <h3>{current.title}</h3>

            <div className="content-scroll">

              <p>{current.content}</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;