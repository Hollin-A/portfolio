import Image from "next/image";
import { profile } from "@/data/profile";

const { hero, work, projects, writing, contact } = profile;

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-16 px-6 py-16">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">
          {hero.heading}
        </h1>
        <p className="mt-2 text-lg font-medium">{hero.title}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4">
          {hero.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
          <li>
            <a className="underline" href={`mailto:${hero.email}`}>
              {hero.email}
            </a>
          </li>
        </ul>
        <div className="mt-8 flex flex-col gap-4">
          {hero.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="mb-6 text-xl font-semibold">
          {work.heading}
        </h2>
        <ul className="flex flex-col gap-6">
          {work.roles.map((role) => (
            <li key={`${role.company}-${role.title}`}>
              <h3 className="font-medium">
                {role.title}, {role.company}
              </h3>
              <p className="text-sm">{role.dates}</p>
              <p className="mt-2">{role.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm">{work.education}</p>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title" className="mb-6 text-xl font-semibold">
          {projects.heading}
        </h2>
        <ul className="flex flex-col gap-10">
          {projects.items.map((project) => (
            <li key={project.name} className="flex flex-col gap-4">
              {project.image && (
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  sizes="(min-width: 672px) 624px, 100vw"
                  className="h-auto w-full"
                />
              )}
              <h3 className="font-medium">{project.name}</h3>
              <p>{project.description}</p>
              <p className="text-sm">{project.technologies}</p>
              <ul className="flex gap-4">
                {project.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="underline"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section id="writing" aria-labelledby="writing-title">
        <h2 id="writing-title" className="mb-6 text-xl font-semibold">
          {writing.heading}
        </h2>
        <ul className="flex flex-col gap-4">
          {writing.articles.map((article) => (
            <li key={article.href}>
              <span className="text-sm">{article.date}</span>{" "}
              <a
                className="underline"
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {article.title}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title" className="mb-6 text-xl font-semibold">
          {contact.heading}
        </h2>
        <p>
          {contact.lead}{" "}
          <a className="underline" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        </p>
        <ul className="mt-4 flex flex-wrap gap-4">
          {contact.links.map((link) => (
            <li key={link.label}>
              <a
                className="underline"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <footer className="text-sm">
        {profile.footer.before}
        <a
          className="underline"
          href={profile.footer.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {profile.footer.linkLabel}
        </a>
        {profile.footer.after}
      </footer>
    </main>
  );
}
