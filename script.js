// ==========================================================
// Nicolás Escolar — Portfolio
// ==========================================================

// ---------- Traducciones ----------

const translations = {
  es: {
    "nav.projects": "Proyectos",
    "nav.about": "Sobre mí",
    "nav.contact": "Contacto",

    "hero.status": "Disponible para proyectos",
    "hero.role1": "Desarrollador",
    "hero.role2": "Full Stack.",
    "hero.lead":
      "Diseño y desarrollo webs y sistemas a medida — de la idea a producción. Freelance desde Buenos Aires, Argentina, para clientes de todo el mundo.",
    "hero.ctaProjects": "Ver proyectos",
    "hero.ctaContact": "Contactarme",

    "projects.title": "Proyectos seleccionados",
    "projects.live": "En producción",
    "projects.code": "Código",
    "projects.more": "Ver todo en GitHub",
    "projects.p1":
      "Landing page para un estudio jurídico. Diseño sobrio, carga rápida y estructura orientada a conversión.",
    "projects.p2":
      "Sistema integral para el seguimiento de cirugías especializadas en el ámbito privado.",
    "projects.p3":
      "E-commerce de impresoras 3D con React en el frontend y Express en el backend.",
    "projects.p4":
      "Plataforma online para gimnasios: administración de socios, empleados y facturación.",
    "projects.p5":
      "Aplicación web para scouts deportivos, enfocada en la evaluación de jugadores de rugby.",

    "about.title": "Sobre mí",
    "about.p1":
      "Soy Nicolás Escolar, desarrollador Full Stack con foco en web. Construyo desde e-commerce y sistemas de gestión hasta landings y aplicaciones completas, siempre con atención al detalle y a la experiencia del usuario.",
    "about.p2":
      "Curso el último año de Analista de Sistemas con promedio 8,80 y trabajo de forma freelance desde Argentina. Me manejo con fluidez en todo el stack: frontend, backend, bases de datos y despliegue.",
    "about.f1k": "Formación",
    "about.f1v": "Analista de Sistemas · último año",
    "about.f2k": "Promedio académico",
    "about.f3k": "Base",
    "about.f3v": "Buenos Aires, Argentina",

    "studio.p1":
      "Además de mi trabajo freelance, llevo Nes Web Studio: contenido sobre diseño y desarrollo web, procesos y proyectos reales.",

    "contact.title": "Contacto",
    "contact.big": "¿Tenés un proyecto en mente?",
    "contact.sub": "Escribime y lo conversamos. Respondo por mail o WhatsApp.",
  },

  en: {
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.contact": "Contact",

    "hero.status": "Available for projects",
    "hero.role1": "Full Stack",
    "hero.role2": "Developer.",
    "hero.lead":
      "I design and build custom websites and systems — from idea to production. Freelance from Buenos Aires, Argentina, for clients worldwide.",
    "hero.ctaProjects": "View projects",
    "hero.ctaContact": "Get in touch",

    "projects.title": "Selected projects",
    "projects.live": "Live",
    "projects.code": "Source",
    "projects.more": "See everything on GitHub",
    "projects.p1":
      "Landing page for a law firm. Clean design, fast loading and a conversion-oriented structure.",
    "projects.p2":
      "End-to-end system for tracking specialized surgeries in the private sector.",
    "projects.p3":
      "3D printer e-commerce built with React on the frontend and Express on the backend.",
    "projects.p4":
      "Online platform for gyms: members, staff and billing management.",
    "projects.p5":
      "Web application for sports scouts, focused on rugby player evaluation.",

    "about.title": "About me",
    "about.p1":
      "I'm Nicolás Escolar, a Full Stack developer focused on the web. I build everything from e-commerce and management systems to landing pages and full applications, always with attention to detail and user experience.",
    "about.p2":
      "I'm in my final year of Systems Analysis with an 8.80 average, working freelance from Argentina. I'm fluent across the whole stack: frontend, backend, databases and deployment.",
    "about.f1k": "Education",
    "about.f1v": "Systems Analysis · final year",
    "about.f2k": "Academic average",
    "about.f3k": "Based in",
    "about.f3v": "Buenos Aires, Argentina",

    "studio.p1":
      "Alongside my freelance work I run Nes Web Studio: content about web design and development, process and real projects.",

    "contact.title": "Contact",
    "contact.big": "Have a project in mind?",
    "contact.sub": "Write me and let's talk. I reply by email or WhatsApp.",
  },
};

// ---------- Cambio de idioma ----------

const langToggle = document.getElementById("lang-toggle");
let lang = localStorage.getItem("lang") || "es";

function applyLang(next) {
  lang = next;
  localStorage.setItem("lang", lang);
  document.documentElement.lang = lang;
  langToggle.textContent = lang === "es" ? "EN" : "ES";

  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
}

langToggle.addEventListener("click", () => {
  applyLang(lang === "es" ? "en" : "es");
});

if (lang !== "es") applyLang(lang);

// ---------- Header con borde al scrollear ----------

const header = document.getElementById("site-header");

function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 8);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Aparición al hacer scroll ----------

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// ---------- Año actual ----------

document.getElementById("year").textContent = new Date().getFullYear();
