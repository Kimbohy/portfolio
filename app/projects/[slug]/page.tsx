import { notFound } from "next/navigation";
import StructuredData from "@/components/StructuredData";
import {
  breadcrumbSchema,
  ProjectBreadcrumbs,
  projectTrail,
} from "@/components/Work/ProjectBreadcrumbs";
import ProjectGallery from "@/components/Work/ProjectGallery";
import projectTitleStyles from "@/components/Work/ProjectTitle.module.css";
import { ProjectLink, ProjectShell } from "@/components/Work/ProjectShell";
import { displayName } from "@/const/profile";
import { getTechByName } from "@/const/tech";
import {
  allProjects,
  projectCover,
  projectDefaultMode,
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
  const path = projectPath(project.slug);
  const url = absoluteUrl(path);
  const trail = projectTrail({ name: project.title, path });
  const breadcrumbs = breadcrumbSchema(trail);
  const cover = projectCover(project.slug);
  const images = project.images.concat(project.additionalImages ?? []);
  // The phone project's cover is a composite, separate from its individual screens.
  if (project.coverAlt) {
    images.unshift({ src: cover, alt: project.coverAlt, width: 1200, height: 630 });
  }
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
    <ProjectShell defaultMode={projectDefaultMode(project.slug)}>
      <StructuredData
        graph={[
          person,
          breadcrumbs,
          {
            "@type": "WebPage",
            "@id": `${url}#page`,
            url,
            name: project.headline,
            description: project.description,
            inLanguage: "en",
            breadcrumb: { "@id": breadcrumbs["@id"] },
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
      <ProjectBreadcrumbs trail={trail} />
      <article>
        <h1 className="mt-12 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {project.headline}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground-muted">
          {project.description}
        </p>
        <ProjectGallery
          key={project.slug}
          images={images}
          cover={cover}
          portrait={project.platform === "mobile"}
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
                <ProjectLink
                  path={projectPath(entry.slug)}
                  defaultMode={projectDefaultMode(entry.slug)}
                  className="text-secondary hover:text-primary-light focus-visible:outline-primary-light"
                >
                  <span className={projectTitleStyles.title}>{entry.headline}</span>
                </ProjectLink>
              </li>
            ))}
          </ul>
          <ProjectLink
            path="/"
            homeSection="contact"
            className={`mt-8 inline-block ${linkStyle}`}
          >
            Contact {displayName}
          </ProjectLink>
        </section>
      </article>
    </ProjectShell>
  );
}
