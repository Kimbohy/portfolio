import Link from "next/link";
import { mlProjects, projectPath, projects } from "@/const/works";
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
    <div id={sectionId} className="pt-20 md:pt-24 bg-background">
      <h2
        data-reveal="heading"
        className="p-3 md:p-5 text-4xl md:text-6xl text-secondary bg-background"
      >
        {mode === "ml" ? "Machine learning projects" : "Development projects"}
      </h2>
      <Link
        href="/projects"
        className="mx-4 inline-block text-secondary underline underline-offset-4 md:mx-6"
      >
        Browse all projects
      </Link>
      <div className="flex flex-col gap-16 md:gap-24 bg-background h-max pt-8 md:pt-16 ">
        {workList.map((project) => (
          <WorkCard
            key={project.slug}
            href={projectPath(project.slug)}
            title={project.title}
            description={project.description}
            longDescription={project.longDescription}
            images={project.images}
            platform={project.platform}
            tech={project.tech}
            github={project.github}
            website={project.website}
          />
        ))}
      </div>
    </div>
  );
}

export default Work;
