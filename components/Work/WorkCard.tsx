"use client";
import Link from "next/link";
import Image from "next/image";
import WorkImages from "./WorkImages";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { TechList } from "./TechList";
import type { ProjectData } from "@/const/works";
import PhoneImages from "./PhoneImages";
import styles from "./ProjectTitle.module.css";

function WorkCard({
  title,
  description,
  longDescription,
  images,
  href,
  platform = "web",
  tech,
  github,
  website,
  children,
}: Omit<ProjectData, "slug" | "problem" | "related" | "headline"> & {
  href: string;
  children?: ReactNode;
}) {
  const [techDetailsOpen, setTechDetailsOpen] = useState(false);
  const techRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleTechEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setTechDetailsOpen(true);
  };

  const handleTechLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setTechDetailsOpen(false);
    }, 2000);
  };

  // Click outside detection
  useEffect(() => {
    if (!techDetailsOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (techRef.current && !techRef.current.contains(event.target as Node)) {
        setTechDetailsOpen(false);
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [techDetailsOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-end min-h-[24rem] p-4 md:p-0">
      <div className="mb-28 flex flex-col lg:flex-row w-full md:pl-20 rounded-lg h-fit">
        <div
          data-reveal
          className="relative w-full md:w-[700px] left-0 md:left-0 [--reveal-travel:6px]"
        >
          {platform === "mobile" ? (
            <PhoneImages slides={images} />
          ) : (
            <WorkImages slides={images} />
          )}
        </div>
        <div className="flex flex-col items-start p-4 md:p-10 mt-8 md:mt-0">
          <div
            data-reveal
            className="flex flex-col items-start lg:[--reveal-delay:70ms]"
          >
            {platform === "mobile" && (
              <span className="mb-1 text-xs uppercase tracking-widest text-secondary/60">
                Mobile app
              </span>
            )}
            <h3 className="text-3xl md:text-5xl text-secondary">
              <Link href={href} prefetch={false}>
                <span className={styles.title}>{title}</span>
              </Link>
            </h3>
            <p className="text-lg md:text-xl text-secondary mb-2">
              {description}
            </p>
            <p className="text-sm text-secondary/80 mb-4 max-w-md">
              {longDescription}
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-3 md:mt-5">
            {github && typeof github === "string" ? (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary text-background px-2 py-1 md:px-4 md:py-2 rounded-2xl hover:bg-secondary/80 transition-all text-sm md:text-base flex items-center gap-2 hover:scale-105"
              >
                <Image
                  src="/images/icons/github_bl.svg"
                  alt=""
                  width={16}
                  height={16}
                  sizes="16px"
                />
                GitHub<span className="sr-only"> repository for {title}</span>
              </a>
            ) : Array.isArray(github) ? (
              github.map((link, index) => (
                <a
                  key={index}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-secondary text-background px-2 py-1 md:px-4 md:py-2 rounded-2xl hover:bg-secondary/80 transition-all text-sm md:text-base flex items-center gap-2 hover:scale-105"
                >
                  <Image
                    src="/images/icons/github_bl.svg"
                    alt=""
                    width={16}
                    height={16}
                    sizes="16px"
                  />
                  GitHub<span className="sr-only"> repository for {title}</span>{" "}
                  · {link.split("/").pop()}
                </a>
              ))
            ) : null}
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary text-background px-2 py-1 md:px-4 md:py-2 rounded-2xl hover:bg-secondary/80 transition-all text-sm md:text-base flex items-center gap-2 hover:scale-105"
              >
                <Image
                  src="/images/icons/glob.svg"
                  alt=""
                  width={20}
                  height={20}
                  sizes="20px"
                />
                Visit Site<span className="sr-only"> for {title}</span>
              </a>
            )}
          </div>
          <div
            className={`bg-secondary rounded-2xl mt-4 md:mt-5 transition-all duration-300 ${
              techDetailsOpen
                ? "w-full md:w-[400px] p-0"
                : "w-full md:w-fit px-2 py-[5px] flex flex-wrap gap-1 justify-center items-center md:justify-start"
            }`}
            ref={techRef}
            onMouseEnter={handleTechEnter}
            onMouseLeave={handleTechLeave}
            onFocus={handleTechEnter}
            onBlur={handleTechLeave}
            tabIndex={0}
          >
            <TechList
              tech={tech}
              techDetailsOpen={techDetailsOpen}
              projectId={title}
            />
          </div>
        </div>
      </div>
      {children}
      <div
        aria-hidden="true"
        data-project-divider
        className="relative w-full md:w-1/2 h-px bg-secondary/30"
      />
    </div>
  );
}

export default WorkCard;
