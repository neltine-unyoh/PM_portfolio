import "./Hero.css";
import Navbar from "../../../components/Navbar/Navbar";
import HeroImage from "../../../assets/images/me.png";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-container">

        <Navbar />

        <div className="hero-content">

          {/* LEFT */}

          <div className="hero-left">

            <span className="hero-badge">
              Technical Product Manager
            </span>

            <h1>
              Building products
              <br />
              <span>with evidence,</span>
              <br />
              not assumptions.
            </h1>

            <p>
              I transform user insights into digital products through
              product strategy, collaboration and thoughtful execution.
            </p>

            <div className="hero-buttons">

              <button className="primary-btn">
                View My Work
              </button>

              <button className="secondary-btn">
                Let's Talk
                <ArrowRight size={18}/>
              </button>

            </div>

            <div className="hero-tags">

              <span>Product Strategy</span>

              <span>UX Thinking</span>

              <span>AI Products</span>

              <span>Product Frameworks</span>

            </div>

          </div>

          {/* RIGHT */}

          <div className="hero-right">

            <div className="hero-image-wrapper">

              <img
                src={HeroImage}
                alt="Neltine Unyoh"
              />

            </div>

          </div>

        </div>

      </div>

      

      

    </section>

    

    
  );
};

export default Hero;