import { motion, useMotionValue, useMotionTemplate } from "motion/react";
import { useLang } from "../i18n.jsx";
import { Button, EASE } from "./ui.jsx";

function MaskedLine({ text, delay, className = "" }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className={`block ${className}`}
        initial={{ y: "115%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: EASE }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const { t } = useLang();
  const mx = useMotionValue(-1000);
  const my = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${mx}px ${my}px, rgba(237, 237, 237, 0.045), transparent 70%)`;

  return (
    <section
      className="relative overflow-hidden"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
      }}
      onMouseLeave={() => {
        mx.set(-1000);
        my.set(-1000);
      }}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1040px] px-6 pt-[clamp(160px,26vh,240px)] pb-[clamp(96px,16vh,160px)]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 text-[13px] text-mut"
        >
          <motion.span
            className="h-[7px] w-[7px] rounded-full bg-accent"
            animate={{ opacity: [1, 0.35, 1], scale: [1, 0.85, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />
          {t("hero.status")}
        </motion.p>

        <h1 className="mb-8 text-[clamp(44px,9vw,96px)] font-semibold leading-[1.02] tracking-[-0.04em]">
          <MaskedLine text={t("hero.line1")} delay={0.25} />
          <MaskedLine text={t("hero.line2")} delay={0.38} className="text-mut" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
          className="mb-11 max-w-[560px] text-[clamp(16px,2vw,19px)] leading-relaxed text-mut"
        >
          {t("hero.lead")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: EASE }}
          className="flex flex-wrap gap-3.5"
        >
          <Button href="#proyectos">{t("hero.ctaProjects")}</Button>
          <Button href="#contacto" variant="ghost">{t("hero.ctaContact")}</Button>
        </motion.div>
      </div>
    </section>
  );
}
