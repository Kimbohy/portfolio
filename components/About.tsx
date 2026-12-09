"use client";
import { useRef } from "react";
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
        <h4 className="font-semibold mb-2">
          <GlitchText text={item.year} enabled={active && itemInView} />
        </h4>
        <h5 className="font-medium mb-2">
          <GlitchText text={item.degree} enabled={active && itemInView} />
        </h5>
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
      ? "motivated and passionate about machine learning and applied AI, I am a student at MISA (Applied Mathematics, Computer Science, and Statistics). I am eager to apply my knowledge in model development, data analysis, and problem-solving to real-world challenges. With a strong foundation in coding and mathematics, I am focused on building practical AI systems that are reliable and useful."
      : "motivated and passionate about computer science and technology, I am a student at MISA (Applied Mathematics, Computer Science, and Statistics). I am eager to apply my knowledge in programming and problem-solving to real-world challenges. With a strong foundation in coding and hardware programming, I am looking to further develop my skills through practical experiences and innovative projects.";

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
            <span className="text-5xl">Lovatiana RABARIJAONA</span>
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
