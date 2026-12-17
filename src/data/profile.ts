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
  image?: {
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
  footer: {
    before: string;
    linkLabel: string;
    href: string;
    after: string;
  };
};

export const profile: Profile = {
  name: "Hollin Ariyawansa",
  metadata: {
    title: "Hollin Ariyawansa — Full-stack engineer working with AI and agents",
    description:
      "Hollin Ariyawansa is a full-stack engineer in Melbourne working with AI and agents.",
  },
  hero: {
    heading: "Hollin Ariyawansa",
    title: "A full-stack engineer working with AI and agents.",
    details: ["Melbourne, AU"],
    email: "hi@hollin.dev",
    intro: [
      "I build TypeScript products end to end, from React and Next.js to Node.js and PostgreSQL. I work spec-first and use AI where it helps.",
    ],
  },
  work: {
    heading: "Work",
    roles: [
      {
        title: "Full Stack Developer (contract)",
        company: "HG Intel",
        dates: "Oct 2026 – present",
        description:
          "Lead a quality programme for a healthcare governance platform: built the regression suite, now reshaping a core feature's data model.",
      },
      {
        title: "Software Engineer",
        company: "SLT-Mobitel",
        dates: "2024 — 2026",
        description:
          "Moved a fuel-card platform to React and Spring Boot. Led its terminal's rebuild as an NFC Android app, deployed nationwide.",
      },
      {
        title: "Software Engineer Intern",
        company: "Code94 Labs",
        dates: "2024",
        description:
          "Built Next.js and NestJS data platforms, including dashboards and automated reporting for a Dutch client.",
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
          "Sales tracking and demand forecasting for small retailers. A hybrid LLM and rule-based parser turns plain-language sales into data; a weighted model forecasts stock.",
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
        name: "This site",
        description:
          "Built by a software factory: agents write and review every change, and the Owner merges.",
        technologies: "Next.js · TypeScript · Tailwind CSS",
        links: [
          { label: "Code", href: "https://github.com/Hollin-A/portfolio" },
        ],
      },
      {
        name: "Yenesha Travels",
        description:
          "Moved a Sri Lankan travel agency from WordPress to Next.js and Payload CMS, so the owner manages tours, destinations and the gallery without a developer.",
        technologies: "Next.js · Payload CMS · PostgreSQL · S3",
        image: {
          src: "/projects/yenesha-travels.jpg",
          alt: "Yenesha Travels homepage hero — 'Time to travel the world.' over a pagoda and Mount Fuji among cherry blossoms",
          width: 2000,
          height: 1134,
        },
        links: [{ label: "Demo", href: "https://yenesha-travels.vercel.app" }],
      },
      {
        name: "Nimbus",
        description:
          "Real-time weather alerts over WebSockets, scoped per city by coordinates so Melbourne AU and Melbourne FL never share a stream. Built test-first.",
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
  footer: {
    before: "Built by a ",
    linkLabel: "software factory",
    href: "https://github.com/Hollin-A/portfolio",
    after: ".",
  },
};
