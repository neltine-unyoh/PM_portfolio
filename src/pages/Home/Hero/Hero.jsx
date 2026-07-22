import { Link } from "react-router-dom";
import "./Hero.css";

import HeroImage from "../../../assets/images/Nene.JPG";

function Hero() {
    return (
        <section className="hero">

            <div className="container hero-container">

                <div className="hero-left">

                    <p className="hero-intro">
                        👋 Hi, I'm Neltine, a Product Manager with an engineering mindset.
                    </p>

                    <h1 className="hero-title">
                       From Software Engineer to Technical Product Manager. 
                    </h1>

                    <p className="hero-description">
                        My journey from software engineering to product management taught me that building software is only half the challenge; knowing what deserves to be built is what creates great products.
                  </p>

                    <div className="hero-buttons">

                        <Link
                            to="/projects"
                            className="btn btn-primary"
                        >
                            Explore My Work
                        </Link>

                        <Link
                            to="/contact"
                            className="btn btn-secondary"
                        >
                            Let's Talk
                        </Link>

                    </div>

                    <div className="hero-tags">

                        <span>Product Strategy</span>

                        <span>•</span>

                        <span>Product Discovery</span>

                        <span>•</span>

                        <span>User Experience</span>

                        <span>•</span>

                        <span>Curiosity before code.</span>

                    </div>

                </div>

                <div className="hero-right">

                    <img
                        src={HeroImage}
                        alt="Neltine Unyoh"
                    />

                </div>

            </div>

        </section>
    );
}

export default Hero;