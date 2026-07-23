import { Mail, MessageCircle } from "lucide-react";
import { useLang } from "../i18n.jsx";
import { LINKS } from "../data.js";
import { SectionHead, Reveal, Button } from "./ui.jsx";

export default function Contact() {
  const { t } = useLang();

  return (
    <section id="contacto" className="mx-auto max-w-[1040px] px-6 py-[clamp(72px,12vh,120px)]">
      <SectionHead num="04" title={t("contact.title")} />

      <div className="max-w-[640px]">
        <Reveal>
          <h3 className="mb-4 text-[clamp(28px,5vw,44px)] font-semibold leading-[1.15] tracking-[-0.03em]">
            {t("contact.big")}
          </h3>
          <p className="mb-9 text-mut">{t("contact.sub")}</p>
        </Reveal>

        <Reveal delay={0.15} className="flex flex-wrap gap-3.5">
          <Button href={LINKS.email} className="max-sm:w-full">
            <Mail size={16} aria-hidden="true" />
            Nicolas.escolar@hotmail.com
          </Button>
          <Button href={LINKS.whatsapp} variant="ghost" external className="max-sm:w-full">
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp · +54 9 11 5327 8545
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
