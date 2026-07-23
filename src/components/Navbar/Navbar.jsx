import "./Navbar.css";
import { ArrowUpRight } from "lucide-react";

const Navbar = () => {
  return (
    <header className="navbar">

      <div className="navbar__logo">
        <div className="logo-circle">
          N
        </div>

        <h2>Neltine.</h2>
      </div>

      <nav className="navbar__links">

        <a href="/" className="active">
          Home
        </a>

        <a href="#projects">
          Projects
        </a>

        <a href="#insights">
          Insights
        </a>

        <a href="#about">
          About
        </a>

        <a href="#contact">
          Contact
        </a>

      </nav>

      <button className="navbar__button">

        Let's Talk

        <ArrowUpRight size={18} />

      </button>

    </header>
  );
};

export default Navbar;