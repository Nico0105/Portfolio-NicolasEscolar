import { LangProvider } from "./i18n.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Studio from "./components/Studio.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <LangProvider>
      <Header />
      <main id="top">
        <Hero />
        <Projects />
        <About />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </LangProvider>
  );
}
