"use client";
import { useRef } from "react";
import { fullName } from "@/const/profile";
import GlitchText from "./GlitchText";
import { useMode } from "@/context/PortfolioMode";
import { useInView } from "motion/react";

const education = [
  {
    year: "2024 - Present",
    degree:
      "Master's in Applied Mathematics, Computer Science, and Statistics (MISA)",
    school: "University of Antananarivo",
    description:
      "Specializing in applied mathematics, computer science, and statistical analysis to solve real-world challenges.",
  },
  {
    year: "2023 - 2024",
    degree:
      "Bachelor's in Applied Mathematics, Computer Science, and Statistics (MISA)",
    school: "University of Antananarivo",
    description:
      "Developed advanced problem-solving skills in data analysis and programming.",
  },
  {
    year: "2021 - 2023",
    degree: "Bachelor's in Mathematics and Computer Science",
    school: "University of Antananarivo",
    description:
      "Gained foundational knowledge in Programming and Mathematics.",
  },
  {
    year: "2020",
    degree: "BACC C (High School Diploma)",
    school: "Lycée Privé FJKM Ambatolampy Ambohitrimanjaka",
    description: "Graduated with a strong focus on mathematics and sciences.",
  },
];

type EducationItem = (typeof education)[number];

const EducationTimelineItem = ({
  item,
  index,
  total,
  active,
}: {
  item: EducationItem;
  index: number;
  total: number;
  active: boolean;
}) => {
  const itemRef = useRef(null);
  const itemInView = useInView(itemRef);

  return (
    <div ref={itemRef} data-reveal className="relative pl-12">
      <div className="absolute left-0 top-0 w-4 h-4 bg-foreground rounded-full">
        {index !== total - 1 && (
          <div className="absolute left-1/2 top-4 bottom-[-2rem] w-0.5 bg-foreground transform -translate-x-1/2" />
        )}
      </div>

      <div className="bg-card p-6 rounded-lg shadow-md">
        <p className="font-semibold mb-2">
          <GlitchText text={item.year} enabled={active && itemInView} />
        </p>
        <h4 className="font-medium mb-2">
          <GlitchText text={item.degree} enabled={active && itemInView} />
        </h4>
        <p className="text-foreground mb-2">
          <GlitchText text={item.school} enabled={active && itemInView} />
        </p>
        <p className="text-foreground">
          <GlitchText text={item.description} enabled={active && itemInView} />
        </p>
      </div>
    </div>
  );
};

const About = ({
  mode = "dev",
  sectionId = "about",
}: {
  mode?: "dev" | "ml";
  sectionId?: string;
}) => {
  const { mode: activeMode } = useMode();
  const introRef = useRef(null);
  const introInView = useInView(introRef);
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef);

  const introText =
    mode === "ml"
      ? "an AI engineer in Madagascar with an interest in data science and machine learning. My projects range from fine-tuning GPT-2 for Malagasy to building a document question-answering API that runs locally. My studies at MISA bring applied mathematics, computer science and statistics into that work."
      : "a full stack developer and AI engineer based in Madagascar. I build web applications, APIs and machine learning tools. My background at MISA combines applied mathematics, computer science and statistics, and I enjoy bringing those disciplines together in working software.";

  return (
    <div
      id={sectionId}
      className="pt-20 md:pt-24 bg-background text-foreground"
    >
      <h2 data-reveal="heading" className="p-3 md:p-5 text-4xl md:text-6xl">
        About Me
      </h2>

      <section className="py-16 px-8 max-w-6xl mx-auto">
        <div ref={introRef} data-reveal className="mb-16 [--reveal-delay:65ms]">
          <p className="text-2xl leading-relaxed">
            <GlitchText
              text="I am"
              enabled={mode === activeMode && introInView}
            />{" "}
            <span className="text-5xl">{fullName}</span>
            , <br />
            <span>{introText}</span>
          </p>
        </div>

        <div className="relative py-8">
          <h3 ref={titleRef} className="text-2xl font-bold mb-8">
            <GlitchText
              text="Education"
              enabled={mode === activeMode && titleInView}
            />
          </h3>
          <div className="flex flex-col gap-7">
            {education.map((item, index) => (
              <EducationTimelineItem
                key={item.year}
                item={item}
                index={index}
                total={education.length}
                active={mode === activeMode}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
