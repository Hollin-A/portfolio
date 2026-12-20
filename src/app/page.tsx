import Image from "next/image";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./theme-toggle";

const { hero, work, projects, writing, contact } = profile;

const headingClass = "mb-4 text-[1.125rem] leading-[1.4] font-semibold";
const metaClass = "font-mono text-[0.875rem] leading-[1.5] text-muted";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-12 px-6 py-16">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>

      <section>
        <h1 className="text-[1.5rem] leading-[1.3] font-semibold">
          {hero.heading}
        </h1>
        <p className="mt-1 text-accent">{hero.title}</p>
        <ul className={`mt-2 flex flex-wrap gap-x-4 ${metaClass}`}>
          {hero.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
          <li>
            <a href={`mailto:${hero.email}`}>{hero.email}</a>
          </li>
        </ul>
        <div className="mt-4 flex flex-col gap-4">
          {hero.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className={headingClass}>
          {work.heading}
        </h2>
        <ul className="flex flex-col gap-6">
          {work.roles.map((role) => (
            <li key={`${role.company}-${role.title}`}>
              <h3 className="font-medium">
                {role.title}, {role.company}
              </h3>
              <p className={metaClass}>{role.dates}</p>
              <p className="mt-1">{role.description}</p>
            </li>
          ))}
        </ul>
        <p className={`mt-6 ${metaClass}`}>{work.education}</p>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title" className={headingClass}>
          {projects.heading}
        </h2>
        <ul className="flex flex-col gap-6">
          {projects.items.map((project) => (
            <li
              key={project.name}
              className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6"
            >
              {project.image && (
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 640px) 240px, 100vw"
                  className="aspect-video w-full rounded-lg border border-border object-cover object-left-top sm:w-60 sm:shrink-0"
                />
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-medium">{project.name}</h3>
                <p className="mt-1">{project.description}</p>
                <div
                  className={`mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${metaClass}`}
                >
                  <p>{project.technologies}</p>
                  <ul className="flex flex-wrap gap-x-4">
                    {project.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="writing" aria-labelledby="writing-title">
        <h2 id="writing-title" className={headingClass}>
          {writing.heading}
        </h2>
        <ul className="flex flex-col gap-6">
          {writing.articles.map((article) => (
            <li key={article.href}>
              <a href={article.href} target="_blank" rel="noopener noreferrer">
                {article.title}
              </a>
              <p className={metaClass}>{article.date}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title" className={headingClass}>
          {contact.heading}
        </h2>
        <p>
          {contact.lead} <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <ul className="mt-4 flex flex-wrap gap-4">
          {contact.links.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className={metaClass}>
        {profile.footer.before}
        <a href={profile.footer.href} target="_blank" rel="noopener noreferrer">
          {profile.footer.linkLabel}
        </a>
        {profile.footer.after}
      </footer>
    </main>
  );
}
