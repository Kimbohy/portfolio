import { ChevronRight } from "lucide-react";
import { absoluteUrl } from "@/utils/seo";
import { ProjectLink } from "./ProjectShell";

type Crumb = { name: string; path: string };

export function projectTrail(current?: Crumb): Crumb[] {
  const parents = [
    { name: "Portfolio", path: "/" },
    { name: "All projects", path: "/projects" },
  ];
  return current ? [...parents, current] : parents;
}

export function breadcrumbSchema(trail: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": absoluteUrl(trail[trail.length - 1].path + "#breadcrumb"),
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

export function ProjectBreadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-foreground-muted">
        {trail.map(({ name, path }, index) => (
          <li key={path} className="flex items-center gap-2">
            {index > 0 && <ChevronRight aria-hidden="true" size={14} />}
            {index === trail.length - 1 ? (
              <span aria-current="page" className="font-medium text-secondary">
                {name}
              </span>
            ) : (
              <ProjectLink
                path={path}
                className="py-1 underline-offset-4 hover:text-secondary hover:underline"
              >
                {name}
              </ProjectLink>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
