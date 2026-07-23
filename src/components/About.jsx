import { useLang } from "../i18n.jsx";
import { SKILLS } from "../data.js";
import { SectionHead, Reveal } from "./ui.jsx";

function Fact({ k, v, delay }) {
  return (
    <Reveal delay={delay} className="border-l border-line pl-5">
      <dt className="mb-1 text-xs uppercase tracking-widest text-mut">{k}</dt>
      <dd className="text-[15px] font-medium">{v}</dd>
    </Reveal>
  );
}

export default function About() {
  const { t } = useLang();

  return (
    <section id="sobre-mi" className="mx-auto max-w-[1040px] px-6 py-[clamp(72px,12vh,120px)]">
      <SectionHead num="02" title={t("about.title")} />

      <div className="mb-14 grid gap-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <Reveal>
          <p className="mb-5 leading-relaxed text-mut">{t("about.p1")}</p>
          <p className="leading-relaxed text-mut">{t("about.p2")}</p>
        </Reveal>

        <dl className="flex flex-col gap-6">
          <Fact k={t("about.f1k")} v={t("about.f1v")} delay={0.1} />
          <Fact k={t("about.f2k")} v={t("about.f2v")} delay={0.2} />
          <Fact k={t("about.f3k")} v={t("about.f3v")} delay={0.3} />
        </dl>
      </div>

      <Reveal>
        <div
          className="marquee overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
          aria-label="Tecnologías"
        >
          <div className="marquee-track flex w-max gap-2.5 pr-2.5">
            {[...SKILLS, ...SKILLS].map((skill, i) => (
              <span
                key={`${skill}-${i}`}
                className="whitespace-nowrap rounded-full border border-line px-4 py-2 text-[13px] text-mut transition-colors hover:border-mut hover:text-fg"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
