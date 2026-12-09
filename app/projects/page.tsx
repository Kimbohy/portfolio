import Image from "next/image";
import StructuredData from "@/components/StructuredData";
import projectTitleStyles from "@/components/Work/ProjectTitle.module.css";
import {
  breadcrumbSchema,
  ProjectBreadcrumbs,
  projectTrail,
} from "@/components/Work/ProjectBreadcrumbs";
import {
  ProjectGroups,
  ProjectLink,
  ProjectShell,
} from "@/components/Work/ProjectShell";
import { displayName } from "@/const/profile";
import {
  allProjects,
  mlProjects,
  mlOnlyProjects,
  projectCover,
  projectDefaultMode,
  projectPath,
  projects,
  type ProjectData,
} from "@/const/works";
import { absoluteUrl, pageMetadata, website } from "@/utils/seo";

const title = "Software and machine learning projects";
const description = `Explore ${displayName}’s web applications, mobile apps and machine learning projects, with implementation details, technology stacks and available source code.`;
export const metadata = pageMetadata("/projects", title, description);

function projectCard(project: ProjectData) {
  return (
    <li key={project.slug} className="border-t border-border">
      <ProjectLink
        path={projectPath(project.slug)}
        defaultMode={projectDefaultMode(project.slug)}
        prefetch={false}
        className="flex h-full items-start gap-4 py-5 focus-visible:outline-primary-light"
      >
        <Image
          src={projectCover(project.slug)}
          alt=""
          width={1200}
          height={630}
          sizes="(min-width: 1024px) 128px, 80px"
          className="mt-1 aspect-video w-20 shrink-0 rounded-md border border-border object-cover lg:w-32"
        />
        <div>
          <h3 className="text-lg font-medium leading-tight">
            <span className={projectTitleStyles.title}>{project.headline}</span>
          </h3>
          <p className="mt-2 leading-relaxed text-foreground-muted">
            {project.description}
          </p>
        </div>
      </ProjectLink>
    </li>
  );
}

export default function Projects() {
  const trail = projectTrail();
  const breadcrumbs = breadcrumbSchema(trail);
  return (
    <ProjectShell>
      <StructuredData
        graph={[
          breadcrumbs,
          {
            "@type": "CollectionPage",
            "@id": absoluteUrl("/projects#collection"),
            url: absoluteUrl("/projects"),
            name: title,
            description,
            inLanguage: "en",
            breadcrumb: { "@id": breadcrumbs["@id"] },
            isPartOf: { "@id": website["@id"] },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: allProjects.map((project, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: project.headline,
                url: absoluteUrl(projectPath(project.slug)),
              })),
            },
          },
        ]}
      />
      <ProjectBreadcrumbs trail={trail} />
      <h1 className="mt-12 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
        From Android widgets to Malagasy language models, these projects show
        what I built, how it works and the tools behind it.
      </p>
      <ProjectGroups
        dev={projects.filter((project) => !mlProjects.includes(project)).map(projectCard)}
        ml={mlOnlyProjects.map(projectCard)}
        shared={projects.filter((project) => mlProjects.includes(project)).map(projectCard)}
      />
    </ProjectShell>
  );
}
