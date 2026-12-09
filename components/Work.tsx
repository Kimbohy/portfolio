import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  mlProjects,
  projectDefaultMode,
  projectPath,
  projects,
} from "@/const/works";
import { portfolioHref } from "@/utils/portfolioLinks";
import WorkCard from "./Work/WorkCard";

function Work({
  mode = "dev",
  sectionId = "work",
}: {
  mode?: "dev" | "ml";
  sectionId?: string;
}) {
  const workList = mode === "ml" ? mlProjects : projects;

  return (
    <section
      id={sectionId}
      aria-labelledby={`${sectionId}-title`}
      className="pt-20 md:pt-24 bg-background"
    >
      <h2
        id={`${sectionId}-title`}
        data-reveal="heading"
        className="p-3 md:p-5 text-4xl md:text-6xl text-secondary bg-background"
      >
        {mode === "ml" ? "Machine learning projects" : "Development projects"}
      </h2>
      <div className="flex flex-col gap-16 md:gap-24 bg-background h-max pt-8 md:pt-16 ">
        {workList.map((project, index) => (
          <WorkCard
            key={project.slug}
            href={portfolioHref(
              projectPath(project.slug),
              mode,
              projectDefaultMode(project.slug),
            )}
            title={project.title}
            description={project.description}
            longDescription={project.longDescription}
            images={project.images}
            platform={project.platform}
            tech={project.tech}
            github={project.github}
            website={project.website}
          >
            {index === workList.length - 1 && (
              <footer className="px-4 pb-8 md:pb-12">
                <Link
                  href={portfolioHref("/projects", mode)}
                  className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-secondary bg-secondary px-6 py-3 font-semibold text-background hover:bg-background hover:text-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-safe:transition-colors sm:gap-4 sm:px-8 sm:text-lg"
                >
                  Browse all projects
                  <ArrowRight
                    aria-hidden="true"
                    size={20}
                    strokeWidth={1.75}
                    className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              </footer>
            )}
          </WorkCard>
        ))}
      </div>
    </section>
  );
}

export default Work;
