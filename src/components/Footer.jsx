import { LINKS } from "../data.js";

const FOOTER_LINKS = [
  { label: "GitHub", href: LINKS.github, external: true },
  { label: "TikTok", href: LINKS.tiktok, external: true },
  { label: "Instagram", href: LINKS.instagram, external: true },
  { label: "Email", href: LINKS.email, external: false },
];

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line py-8">
      <div className="mx-auto flex max-w-[1040px] flex-wrap items-center justify-between gap-4 px-6 text-[13px] text-mut">
        <p>© {new Date().getFullYear()} Nicolás Escolar</p>
        <nav className="flex gap-6" aria-label="Redes">
          {FOOTER_LINKS.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="transition-colors hover:text-fg"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
