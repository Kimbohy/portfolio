"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import Header from "@/components/FirstPage/Header";
import styles from "@/components/ModeScene.module.css";
import { PortfolioProvider, useMode, type Mode } from "@/context/PortfolioMode";
import { portfolioHref, sectionHash } from "@/utils/portfolioLinks";

function ProjectFrame({ children }: { children: ReactNode }) {
  const { mode } = useMode();
  return (
    <div
      data-mode={mode}
      className={`${mode === "ml" ? styles.panelMl : ""} min-h-screen bg-background text-secondary motion-safe:transition-colors motion-safe:duration-300`}
    >
      <Header onProjects />
      <main className="mx-auto max-w-6xl px-5 pt-24 pb-16 sm:px-10 md:pt-28">
        {children}
      </main>
    </div>
  );
}

export function ProjectShell({
  children,
  defaultMode = "dev",
}: {
  children: ReactNode;
  defaultMode?: Mode;
}) {
  return (
    <NuqsAdapter>
      <PortfolioProvider key={defaultMode} defaultMode={defaultMode}>
        <ProjectFrame>{children}</ProjectFrame>
      </PortfolioProvider>
    </NuqsAdapter>
  );
}

export function ProjectLink({
  path,
  defaultMode,
  homeSection,
  children,
  className,
  prefetch,
}: {
  path: string;
  defaultMode?: Mode;
  homeSection?: "contact";
  children: ReactNode;
  className?: string;
  prefetch?: boolean;
}) {
  const { mode } = useMode();
  const href =
    portfolioHref(path, mode, defaultMode) +
    (homeSection ? sectionHash(homeSection, mode) : "");
  return (
    <Link href={href} className={className} prefetch={prefetch}>
      {children}
    </Link>
  );
}

export function ProjectGroups({
  dev,
  ml,
  shared,
}: {
  dev: ReactNode;
  ml: ReactNode;
  shared: ReactNode;
}) {
  const { mode } = useMode();
  const groups = {
    dev: { heading: "Web, mobile and connected devices", cards: dev },
    ml: { heading: "Machine learning and data science", cards: ml },
  };
  const order: Mode[] = mode === "dev" ? ["dev", "ml"] : ["ml", "dev"];
  return order.map((key) => {
    const group = groups[key];
    return (
      <section key={key} className="mt-12">
        <h2 className="mb-4 text-2xl font-medium">{group.heading}</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {group.cards}
          {key === mode && shared}
        </ul>
      </section>
    );
  });
}
