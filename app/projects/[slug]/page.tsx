import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import StructuredData from "@/components/StructuredData";
import modeStyles from "@/components/ModeScene.module.css";
import { displayName } from "@/const/profile";
import { getTechByName } from "@/const/tech";
import {
  allProjects,
  mlOnlyProjects,
  projectCover,
  projectPath,
} from "@/const/works";
import { absoluteUrl, pageMetadata, person, website } from "@/utils/seo";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return allProjects.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return allProjects.find((entry) => entry.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props) {
  const project = findProject((await params).slug);
  return pageMetadata(
    projectPath(project.slug),
    project.headline,
    project.description,
    {
      url: projectCover(project.slug),
      alt: project.coverAlt ?? project.images[0].alt,
    },
  );
}

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  const url = absoluteUrl(projectPath(project.slug));
  const cover = projectCover(project.slug);
  const isMl = mlOnlyProjects.includes(project);
  const techs = project.tech.map(
    ({ name }) => getTechByName(name) ?? { tech: name, name, type: undefined },
  );
  const languages = techs
    .filter((tech) => tech.type === "language")
    .map((tech) => tech.name);
  const repositories =
    typeof project.github === "string"
      ? [project.github]
      : (project.github ?? []);
  const related = allProjects.filter(({ slug }) =>
    project.related.includes(slug),
  );
  const linkStyle =
    "text-secondary underline decoration-primary-light underline-offset-4 hover:text-primary-light";

  return (
    <main
      data-mode={isMl ? "ml" : "dev"}
      className={`${isMl ? modeStyles.panelMl : ""} min-h-screen bg-background px-5 py-10 text-secondary sm:px-10`}
    >
      <StructuredData
        graph={[
          person,
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: project.headline,
            description: project.description,
            inLanguage: "en",
            isPartOf: { "@id": website["@id"] },
            mainEntity: { "@id": `${url}#software` },
          },
          {
            "@type": "SoftwareSourceCode",
            "@id": `${url}#software`,
            url,
            name: project.title,
            headline: project.headline,
            description: project.description,
            author: { "@id": person["@id"] },
            image: absoluteUrl(cover),
            ...(languages.length > 0 && { programmingLanguage: languages }),
            keywords: techs.map((tech) => tech.name),
            ...(repositories.length > 0 && { codeRepository: repositories }),
          },
        ]}
      />
      <article className="mx-auto max-w-5xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap gap-x-3 text-sm text-foreground-muted"
        >
          <Link href="/" className="hover:underline">
            {displayName}
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/projects" className="hover:underline">
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>
        <h1 className="mt-12 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {project.headline}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground-muted">
          {project.description}
        </p>
        <Image
          src={cover}
          alt={project.coverAlt ?? project.images[0].alt}
          width={1200}
          height={630}
          sizes="(min-width: 1104px) 1024px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 40px)"
          preload
          className="mt-8 h-auto w-full rounded-xl border border-border"
        />
        <div className="mt-10 grid gap-10 md:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-medium">The problem</h2>
              <p className="mt-2 leading-relaxed">{project.problem}</p>
            </section>
            <section>
              <h2 className="text-2xl font-medium">Implementation</h2>
              <p className="mt-2 leading-relaxed">{project.longDescription}</p>
            </section>
          </div>
          <section>
            <h2 className="text-2xl font-medium">Technologies</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {techs.map((tech) => (
                <li
                  key={tech.tech}
                  className="rounded-full bg-card px-3 py-1 text-sm"
                >
                  {tech.name}
                </li>
              ))}
            </ul>
            {(repositories.length > 0 || project.website) && (
              <div className="mt-5 flex flex-col items-start gap-2">
                {repositories.map((repo) => (
                  <a key={repo} href={repo} className={linkStyle}>
                    Source on GitHub · {repo.split("/").pop()}
                  </a>
                ))}
                {project.website && (
                  <a href={project.website} className={linkStyle}>
                    Visit {project.title}
                  </a>
                )}
              </div>
            )}
          </section>
        </div>
        <section className="mt-10 border-t border-border pt-6">
          <h2 className="text-2xl font-medium">Related projects</h2>
          <ul className="mt-3 space-y-2">
            {related.map((entry) => (
              <li key={entry.slug}>
                <Link href={projectPath(entry.slug)} className={linkStyle}>
                  {entry.headline}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={isMl ? "/#contact-ml" : "/#contact"}
            className={`mt-8 inline-block ${linkStyle}`}
          >
            Contact {displayName}
          </Link>
        </section>
      </article>
    </main>
  );
}
