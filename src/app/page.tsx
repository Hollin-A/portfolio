import Image from "next/image";
import { profile } from "@/data/profile";
import { ThemeToggle } from "./theme-toggle";

const { hero, work, projects, writing, contact } = profile;

const headingClass = "mb-4 text-[1.125rem] leading-[1.4] font-semibold";
const metaClass = "font-mono text-[0.875rem] leading-[1.5] text-muted";

// The accent shows at rest on the word "present" only.
function Dates({ value }: { value: string }) {
  return value.split(/(present)/).map((part, index) =>
    part === "present" ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: static split of a constant string
      <span key={index} className="text-accent">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[40rem] flex-col gap-12 px-6 py-16">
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
              <p className={metaClass}>
                <Dates value={role.dates} />
              </p>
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
          {projects.items.map((project) => {
            const [primary, ...otherLinks] = project.links;
            return (
              <li key={project.name} className="flex gap-4">
                {project.image && (
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    sizes="4rem"
                    className="size-16 shrink-0 rounded-[4px] border border-border object-cover"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="font-medium">
                    <a
                      href={primary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.name}
                    </a>
                  </h3>
                  <p className={metaClass}>{project.technologies}</p>
                  <p className="mt-1">{project.description}</p>
                  {otherLinks.length > 0 && (
                    <ul className={`mt-1 flex gap-4 ${metaClass}`}>
                      {otherLinks.map((link) => (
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
                  )}
                </div>
              </li>
            );
          })}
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
