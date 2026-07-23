import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLang } from "../i18n.jsx";
import { EASE } from "./ui.jsx";

export default function Header() {
  const { lang, t, toggle } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-colors duration-300 ${
        scrolled ? "border-line bg-bg/80" : "border-transparent bg-bg/60"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1040px] items-center justify-between px-6">
        <a href="#top" className="text-[15px] font-semibold tracking-tight">
          Nicolás Escolar
        </a>
        <nav className="flex items-center gap-7">
          <a href="#proyectos" className="hidden text-sm text-mut transition-colors hover:text-fg sm:block">
            {t("nav.projects")}
          </a>
          <a href="#sobre-mi" className="hidden text-sm text-mut transition-colors hover:text-fg sm:block">
            {t("nav.about")}
          </a>
          <a href="#contacto" className="text-sm text-mut transition-colors hover:text-fg">
            {t("nav.contact")}
          </a>
          <motion.button
            type="button"
            onClick={toggle}
            whileTap={{ scale: 0.92 }}
            className="cursor-pointer rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold tracking-widest text-mut transition-colors hover:border-mut hover:text-fg"
            aria-label="Switch language"
          >
            {lang === "es" ? "EN" : "ES"}
          </motion.button>
        </nav>
      </div>
    </motion.header>
  );
}
