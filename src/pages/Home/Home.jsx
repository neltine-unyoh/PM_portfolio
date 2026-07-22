import Hero from "./Hero/Hero";
import SectionNav from "./SectionNav/SectionNav";
import About from "./About/About";
import Philosophy from "./Philosophy/Philosophy";
import Process from "./Process/Process";
import FeaturedProjects from "./FeaturedProjects/FeaturedProjects";
import CTA from "./CTA/CTA";

function Home() {
  return (
    <>
      <Hero />
      <SectionNav />
      <About />
      <Philosophy />
      <Process />
      <FeaturedProjects />
      <CTA />
    </>
  );
}

export default Home;