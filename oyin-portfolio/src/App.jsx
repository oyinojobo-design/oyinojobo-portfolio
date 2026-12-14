import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Footer from "./components/Footer.jsx";
import Marquee from "./components/Marquee.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import useActiveSection from "./hooks/useActiveSection.js";
import {
  profile,
  experience,
  projects,
  skills,
  education,
  contact,
  navLinks,
  marquee,
} from "./data.js";

const sectionIds = navLinks.map((link) => link.id);

export default function App() {
  const active = useActiveSection(sectionIds);

  return (
    <>
      <ScrollProgress />
      <Nav brand={profile.brand} links={navLinks} active={active} />
      <Hero
        name={profile.name}
        year={profile.year}
        intro={profile.intro}
        chips={profile.chips}
      />
      <Marquee items={marquee} />
      <Experience roles={experience} />
      <Projects items={projects} />
      <Skills groups={skills} />
      <Education items={education} />
      <Footer {...contact} />
    </>
  );
}
