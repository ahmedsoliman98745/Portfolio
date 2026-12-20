// All of the website's text and links live in this file.
// Edit the values here to update the portfolio — no component changes needed.

export const site = {
  name: "Ahmed Mohamed Soliman",
  shortName: "Ahmed Soliman",
  initials: "AS",
  role: "Front-End Developer",
  location: "Tanta, Egypt",
  email: "ahmedsoliman98745@gmail.com",
  phone: "+201018993266",
  whatsappUrl: "https://wa.me/201018993266",
  linkedinUrl: "https://linkedin.com/in/ahmedsoliman987",
  githubUrl: "https://github.com/ahmedsoliman98745",
  cvUrl: "/cv.pdf",
};

// Small interface labels used by buttons and accessibility attributes.
export const ui = {
  skipToContent: "Skip to main content",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  switchToDark: "Switch to dark mode",
  switchToLight: "Switch to light mode",
  opensInNewTab: "opens in a new tab",
};

export const nav = {
  ariaLabel: "Main navigation",
  links: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
};

export const hero = {
  intro:
    "I build responsive interfaces with React.js and Tailwind CSS on top of solid HTML5, CSS3, and modern JavaScript.",
  primaryCta: { label: "View Projects", href: "#projects" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
  cvCta: { label: "Download CV", href: site.cvUrl },
  profile: {
    // To show a photo, put the image in /public (for example /profile.jpg)
    // and set image to "/profile.jpg". When empty, a monogram card is shown.
    image: "",
    imageAlt: "Portrait of Ahmed Mohamed Soliman",
    initials: site.initials,
  },
};

export const about = {
  eyebrow: "About",
  title: "About me",
  summary:
    "Front-End Developer with a Computer Science degree from Tanta University (2026). I build responsive interfaces with React.js and Tailwind CSS on top of solid HTML5, CSS3, and modern JavaScript.",
  facts: [
    { id: "location", label: "Location", value: site.location },
    {
      id: "education",
      label: "Education",
      value: "Bachelor's Degree in Computer Science, Tanta University, 2026",
    },
    {
      id: "languages",
      label: "Languages",
      value: "Arabic (native), English (intermediate)",
    },
  ],
};

export const skills = {
  eyebrow: "Skills",
  title: "Skills & technologies",
  subtitle: "The technologies and concepts I work with.",
  groups: [
    {
      id: "core",
      title: "Core",
      items: ["HTML5", "CSS3", "JavaScript (ES6+)"],
    },
    {
      id: "react",
      title: "React",
      items: [
        "React.js (Hooks, Context API, component-based architecture)",
        "React Router (protected routes)",
      ],
    },
    {
      id: "styling",
      title: "Styling",
      items: [
        "Tailwind CSS",
        "Responsive Design (Flexbox, Grid)",
        "reusable components",
      ],
    },
    {
      id: "state-auth",
      title: "State and Auth",
      items: [
        "Context API",
        "props and component state",
        "basic authentication flow",
      ],
    },
    {
      id: "tools",
      title: "Tools",
      items: ["Git", "GitHub", "Vercel"],
    },
  ],
};

export const projects = {
  eyebrow: "Projects",
  title: "Selected projects",
  subtitle: "Explore the code on GitHub or try the live demos.",
  buttonLabels: {
    github: "GitHub",
    liveDemo: "Live Demo",
  },
  items: [
    {
      id: "spotify-clone",
      title: "Spotify Clone",
      icon: "headphones",
      description:
        "Music streaming web app built with React.js. Responsive UI with Tailwind CSS, global state with Context API, and audio playback with track selection and controls.",
      tags: ["React.js", "Tailwind CSS", "Context API"],
      githubUrl: "https://github.com/ahmedsoliman98745/Spotify-Clone",
      liveUrl: "https://spotify-clone-wheat-zeta.vercel.app/",
    },
    {
      id: "e-commerce-app",
      title: "E-Commerce App",
      icon: "shopping-bag",
      description:
        "React shopping application with product categories (Men, Women, Kids), product pages, a cart with total price calculation, and login with protected routes. Uses local product data and a simulated login (no real backend).",
      tags: ["React", "React Router", "Context API", "CSS"],
      note: "Demo login: username mor_2314 / password 83r5^_",
      githubUrl: "https://github.com/ahmedsoliman98745/e-commerce-app",
      liveUrl: "https://e-commerce-app-lovat-nine.vercel.app/",
    },
  ],
};

export const education = {
  eyebrow: "Education",
  title: "Education & Certificate",
  subtitle: "My academic background and certification.",
  items: [
    {
      id: "degree",
      kind: "Degree",
      title: "Bachelor's Degree in Computer Science",
      institution: "Tanta University",
      year: "2026",
      icon: "graduation",
    },
    {
      id: "certificate",
      kind: "Certificate",
      title: "McKinsey Forward Program",
      institution: "McKinsey & Company",
      year: "2026",
      icon: "award",
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  title: "Get in touch",
  subtitle: "Reach out by email, WhatsApp, LinkedIn, or GitHub.",
  cards: [
    {
      id: "email",
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: site.phone,
      href: site.whatsappUrl,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/ahmedsoliman987",
      href: site.linkedinUrl,
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/ahmedsoliman98745",
      href: site.githubUrl,
    },
  ],
};

export const footer = {
  tagline: "Front-End Developer based in Tanta, Egypt.",
  backToTop: "Back to top",
  rights: "All rights reserved.",
  builtWith: "Built with React and Tailwind CSS.",
  socials: [
    { id: "github", label: "GitHub", href: site.githubUrl },
    { id: "linkedin", label: "LinkedIn", href: site.linkedinUrl },
  ],
};
