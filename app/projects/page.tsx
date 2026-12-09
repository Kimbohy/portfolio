import Link from "next/link";
import StructuredData from "@/components/StructuredData";
import { displayName } from "@/const/profile";
import {
  allProjects,
  mlOnlyProjects,
  projectPath,
  projects,
} from "@/const/works";
import { absoluteUrl, pageMetadata, website } from "@/utils/seo";

const title = "Software and machine learning projects";
const description = `Explore ${displayName}’s web applications, mobile apps and machine learning projects, with implementation details, technology stacks and available source code.`;
export const metadata = pageMetadata("/projects", title, description);

export default function Projects() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 text-secondary sm:px-10">
      <StructuredData
        graph={[
          {
            "@type": "CollectionPage",
            "@id": absoluteUrl("/projects#collection"),
            url: absoluteUrl("/projects"),
            name: title,
            description,
            inLanguage: "en",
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
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-foreground-muted underline underline-offset-4"
        >
          {displayName}’s portfolio
        </Link>
        <h1 className="mt-12 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-foreground-muted">
          From Android widgets to Malagasy language models, these projects show
          what I built, how it works and the tools behind it.
        </p>
        {[
          { heading: "Web, mobile and connected devices", list: projects },
          {
            heading: "Machine learning and data science",
            list: mlOnlyProjects,
          },
        ].map(({ heading, list }) => (
          <section key={heading} className="mt-12">
            <h2 className="mb-3 text-2xl font-medium">{heading}</h2>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {list.map((project) => (
                <li key={project.slug} className="border-t border-border py-5">
                  <h3 className="text-xl">
                    <Link
                      href={projectPath(project.slug)}
                      prefetch={false}
                      className="underline decoration-primary-light underline-offset-4 hover:text-primary-light"
                    >
                      {project.headline}
                    </Link>
                  </h3>
                  <p className="mt-2 leading-relaxed text-foreground-muted">
                    {project.description}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
