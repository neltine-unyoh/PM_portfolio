import { Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

import Home from "../pages/Home/Home";
import Projects from "../pages/Projects/Projects";
import Insights from "../pages/Insights/Insights";
import Breakdowns from "../pages/Breakdowns/Breakdowns";
import Contact from "../pages/Contact/Contact";

function AppRouter() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/breakdowns" element={<Breakdowns />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
}

export default AppRouter;