import { motion } from "motion/react";

export const EASE = [0.21, 0.47, 0.32, 0.98];

export function Reveal({ children, delay = 0, y = 24, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHead({ num, title }) {
  return (
    <div className="mb-14">
      <Reveal className="flex items-baseline gap-4 pb-5">
        <span className="text-[13px] text-mut tabular-nums">{num}</span>
        <h2 className="text-[clamp(22px,3vw,28px)] font-semibold tracking-tight">
          {title}
        </h2>
      </Reveal>
      <motion.div
        className="h-px bg-line origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: EASE }}
      />
    </div>
  );
}

const buttonStyles = {
  primary: "bg-fg text-bg hover:opacity-85",
  ghost: "ring-1 ring-line text-fg ring-inset hover:ring-mut",
};

export function Button({ href, variant = "primary", external = false, className = "", children }) {
  return (
    <motion.a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors ${buttonStyles[variant]} ${className}`}
    >
      {children}
    </motion.a>
  );
}
