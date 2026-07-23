import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { PROJECTS, LINKS } from "../data.js";
import { SectionHead, Reveal, EASE } from "./ui.jsx";

function ProjectRow({ project, index }) {
  const { t } = useLang();
  const href = project.live ?? project.repo;

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: EASE }}
      className="border-b border-line"
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="group -mx-3 flex flex-col justify-between gap-4 rounded-xl px-3 py-8 transition-colors duration-300 hover:bg-raise md:flex-row md:items-start md:gap-8"
      >
        <div className="max-w-[560px]">
          <h3 className="mb-2 flex flex-wrap items-center gap-3 text-[19px] font-semibold tracking-tight">
            {project.name}
            {project.live && (
              <span className="rounded-full border border-accent/35 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-accent">
                {t("projects.live")}
              </span>
            )}
          </h3>
          <p className="text-[15px] text-mut">{t(project.descKey)}</p>
        </div>
        <div className="flex w-full items-center justify-between gap-6 md:w-auto md:justify-start md:pt-1">
          <span className="text-[13px] text-mut">{project.tags}</span>
          <span className="text-[13px] text-mut tabular-nums">{project.year}</span>
          <ArrowUpRight
            size={18}
            className="text-mut transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
            aria-hidden="true"
          />
        </div>
      </a>
      {project.live && (
        <div className="-mt-3 px-3 pb-5">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-line text-[13px] text-mut transition-colors hover:border-mut hover:text-fg"
          >
            {t("projects.code")}
          </a>
        </div>
      )}
    </motion.li>
  );
}

export default function Projects() {
  const { t } = useLang();

  return (
    <section id="proyectos" className="mx-auto max-w-[1040px] px-6 py-[clamp(72px,12vh,120px)]">
      <SectionHead num="01" title={t("projects.title")} />

      <ul>
        {PROJECTS.map((project, i) => (
          <ProjectRow key={project.name} project={project} index={i} />
        ))}
      </ul>

      <Reveal className="mt-10">
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-sm text-mut transition-colors hover:text-fg"
        >
          {t("projects.more")}
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </Reveal>
    </section>
  );
}
