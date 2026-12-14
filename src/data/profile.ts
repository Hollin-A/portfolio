export type Link = {
  label: string;
  href: string;
};

export type Hero = {
  heading: string;
  title: string;
  details: string[];
  email: string;
  intro: string[];
};

export type Role = {
  title: string;
  company: string;
  dates: string;
  description: string;
};

export type Project = {
  name: string;
  description: string;
  technologies: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  links: Link[];
};

export type Article = {
  title: string;
  date: string;
  href: string;
};

export type Profile = {
  name: string;
  metadata: {
    title: string;
    description: string;
  };
  hero: Hero;
  work: {
    heading: string;
    roles: Role[];
    education: string;
  };
  projects: {
    heading: string;
    items: Project[];
  };
  writing: {
    heading: string;
    articles: Article[];
  };
  contact: {
    heading: string;
    lead: string;
    email: string;
    links: Link[];
  };
  footer: string;
};

export const profile: Profile = {
  name: "Hollin Ariyawansa",
  metadata: {
    title: "Hollin Ariyawansa — Full-Stack Software Engineer",
    description:
      "Full-stack software engineer in Melbourne building TypeScript products with React, Next.js, Node.js and PostgreSQL.",
  },
  hero: {
    heading: "Hi, I'm Hollin.",
    title: "Full-Stack Software Engineer",
    details: [
      "Melbourne, AU",
      "Full Australian work rights",
      "Open to full-stack roles",
    ],
    email: "hi@hollin.dev",
    intro: [
      "I build products end to end in TypeScript: React and Next.js on the front, Node.js and PostgreSQL behind it.",
      "Most recently at SLT-Mobitel, I moved a legacy fuel-card platform to React and Spring Boot and led the rebuild of its point-of-sale terminal as an Android app, both deployed nationwide.",
      "I work spec-first. Decisions get written down, tests come before features, and AI goes where it earns its place.",
    ],
  },
  work: {
    heading: "Work",
    roles: [
      {
        title: "Software Engineer",
        company: "SLT-Mobitel",
        dates: "2024 — 2026",
        description:
          "Moved a legacy JSP fuel-card platform to React and Spring Boot, and led the rebuild of its Linux/C point-of-sale terminal as an Android app with NFC card reading, deployed to fuel stations nationwide.",
      },
      {
        title: "Software Engineer Intern",
        company: "Code94 Labs",
        dates: "2024",
        description:
          "Built Next.js and NestJS data platforms for client products, including dashboards and automated reporting for a Dutch client.",
      },
    ],
    education: "BSc Computer Science, University of Peradeniya, 2024",
  },
  projects: {
    heading: "Selected projects",
    items: [
      {
        name: "Freshcast",
        description:
          "Sales tracking and demand forecasting for small retailers. Vendors log sales in plain language; a hybrid LLM and rule-based parser turns that into data, and a weighted model forecasts what to stock tomorrow.",
        technologies: "Next.js · PostgreSQL · Claude · AWS",
        image: {
          src: "/projects/freshcast.jpg",
          alt: "Freshcast on two phones: tomorrow's demand forecast and the plain-language sales log",
          width: 1400,
          height: 788,
        },
        links: [
          { label: "Live", href: "https://www.freshcast.site/" },
          { label: "Code", href: "https://github.com/Hollin-A/freshcast" },
        ],
      },
      {
        name: "Yenesha Travels",
        description:
          "Rebuilt a Sri Lankan travel agency's WordPress site on Next.js and Payload CMS so the owner manages tours, destinations and the gallery without a developer. The build is complete; launch is waiting on the client's content, so the demo shows placeholder copy.",
        technologies: "Next.js · Payload CMS · PostgreSQL · S3",
        image: {
          src: "/projects/yenesha-travels.jpg",
          alt: "Yenesha Travels homepage hero — 'Time to travel the world.' over a pagoda and Mount Fuji among cherry blossoms",
          width: 2000,
          height: 1134,
        },
        links: [{ label: "Live", href: "https://yenesha-travels.vercel.app" }],
      },
      {
        name: "Self-Editing Site",
        description:
          "Visitors propose content changes; an AI agent moderates them, writes a patch and opens a real GitHub pull request that deploys in under two minutes. CI checks stop the agent from ever touching application code.",
        technologies: "Next.js · Claude · Inngest · GitHub API",
        image: {
          src: "/projects/the-page-that-edits-itself.png",
          alt: "Self-Editing Site interface where a visitor proposes a content change",
          width: 2940,
          height: 1596,
        },
        links: [
          {
            label: "Live",
            href: "https://the-page-that-edits-itself.vercel.app/",
          },
          {
            label: "Code",
            href: "https://github.com/Hollin-A/the-page-that-edits-itself",
          },
        ],
      },
      {
        name: "Nimbus",
        description:
          "Real-time weather alerts over WebSockets, scoped per city by coordinates so Melbourne AU and Melbourne FL never share a stream. Built test-first, with 289 tests and 9 architecture decision records.",
        technologies: "React · Socket.IO · Express · PostgreSQL",
        image: {
          src: "/projects/nimbus.png",
          alt: "Nimbus home screen showing Melbourne's current weather beside a live flood-warning alert",
          width: 2940,
          height: 1524,
        },
        links: [
          { label: "Live", href: "https://nimbus-au.vercel.app" },
          { label: "Code", href: "https://github.com/Hollin-A/nimbus" },
        ],
      },
    ],
  },
  writing: {
    heading: "Writing",
    articles: [
      {
        title:
          "How I Accidentally Shipped API Keys to the Browser — and What Actually Fixes It",
        date: "May 2026",
        href: "https://medium.com/@ariyawansahollin/how-i-accidentally-shipped-api-keys-to-the-browser-and-what-actually-fixes-it-b17b03782d29",
      },
      {
        title:
          "Freshcast — The Sales Tracker & Demand Forecaster App I Built for Small Vendors",
        date: "Apr 2026",
        href: "https://medium.com/@ariyawansahollin/freshcast-the-sales-tracker-demand-forecaster-app-i-built-for-small-vendors-cdf503967933",
      },
    ],
  },
  contact: {
    heading: "Contact",
    lead: "The best way to reach me is email:",
    email: "hi@hollin.dev",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com/in/hollin-ariyawansa" },
      { label: "GitHub", href: "https://github.com/Hollin-A" },
      {
        label: "Book a call",
        href: "https://calendly.com/hollin_ariyawansa/30min",
      },
      { label: "Medium", href: "https://medium.com/@ariyawansahollin" },
    ],
  },
  footer: "© 2026 Hollin Ariyawansa",
};
