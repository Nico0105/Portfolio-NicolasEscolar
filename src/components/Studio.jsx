import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { LINKS } from "../data.js";
import { SectionHead, Reveal } from "./ui.jsx";

function StudioCard({ label, handle, href, delay }) {
  return (
    <Reveal delay={delay}>
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 350, damping: 22 }}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-line px-6 py-5 transition-colors duration-300 hover:border-mut hover:bg-raise"
      >
        <span className="text-[15px] font-semibold">{label}</span>
        <span className="inline-flex items-center gap-1.5 text-[13px] text-mut transition-colors group-hover:text-fg">
          {handle}
          <ArrowUpRight
            size={14}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </motion.a>
    </Reveal>
  );
}

export default function Studio() {
  const { t } = useLang();

  return (
    <section id="studio" className="mx-auto max-w-[1040px] px-6 py-[clamp(72px,12vh,120px)]">
      <SectionHead num="03" title="Nes Web Studio" />

      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <Reveal>
          <p className="max-w-[480px] leading-relaxed text-mut">{t("studio.p1")}</p>
        </Reveal>

        <div className="flex flex-col gap-3">
          <StudioCard label="TikTok" handle="@nes.web.studio" href={LINKS.tiktok} delay={0.1} />
          <StudioCard label="Instagram" handle="@nes.web.studio" href={LINKS.instagram} delay={0.2} />
        </div>
      </div>
    </section>
  );
}
