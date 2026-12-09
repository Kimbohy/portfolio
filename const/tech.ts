export type TechType =
  | "language"
  | "framework"
  | "database"
  | "tools"
  | "library"
  | "auth";

export const techTypeLabels: Record<TechType, string> = {
  language: "Languages",
  framework: "Frameworks",
  database: "Databases",
  tools: "Tools",
  library: "Libraries",
  auth: "Authentication",
};

export interface Tech {
  tech: string;
  name: string;
  desc: string;
  link: string;
  type: TechType;
}

const techList: Tech[] = [
  {
    tech: "seaborn",
    name: "seaborn",
    desc: "Statistical data visualization for Python.",
    link: "https://seaborn.pydata.org/",
    type: "library",
  },
  {
    tech: "kotlin",
    name: "Kotlin",
    desc: "A programming language used for Android development.",
    link: "https://kotlinlang.org/",
    type: "language",
  },
  {
    tech: "android",
    name: "Android",
    desc: "An operating system for mobile devices.",
    link: "https://developer.android.com/",
    type: "tools",
  },
  {
    tech: "riverpod",
    name: "Riverpod",
    desc: "A state management library for Dart and Flutter.",
    link: "https://riverpod.dev/",
    type: "library",
  },
  {
    tech: "angular",
    name: "Angular",
    desc: "A JavaScript framework for building web applications.",
    link: "https://angular.dev/",
    type: "framework",
  },
  {
    tech: "arduino",
    name: "Arduino",
    desc: "An open-source electronics platform based on easy-to-use hardware and software.",
    link: "https://www.arduino.cc/",
    type: "tools",
  },
  {
    tech: "bash",
    name: "Bash",
    desc: "A Unix shell and command language.",
    link: "https://www.gnu.org/software/bash/",
    type: "tools",
  },
  {
    tech: "better-auth",
    name: "Better Auth",
    desc: "An authentication library for TypeScript.",
    link: "https://www.better-auth.com/",
    type: "auth",
  },
  {
    tech: "bun",
    name: "Bun",
    desc: "A fast all-in-one JavaScript runtime.",
    link: "https://bun.sh/",
    type: "framework",
  },
  {
    tech: "c",
    name: "C",
    desc: "A general-purpose programming language.",
    link: "https://en.wikipedia.org/wiki/C_(programming_language)",
    type: "language",
  },
  {
    tech: "chartjs",
    name: "Chart.js",
    desc: "A simple and flexible JavaScript charting library",
    link: "https://www.chartjs.org/",
    type: "library",
  },
  {
    tech: "csharp",
    name: "C#",
    desc: "A modern, object-oriented programming language developed by Microsoft.",
    link: "https://learn.microsoft.com/en-us/dotnet/csharp/",
    type: "language",
  },
  {
    tech: "cpp",
    name: "C++",
    desc: "A general-purpose programming language with performance in mind.",
    link: "https://en.cppreference.com/w/",
    type: "language",
  },
  {
    tech: "css",
    name: "CSS",
    desc: "Style sheet language used for describing the presentation of a document.",
    link: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    type: "language",
  },
  {
    tech: "chromadb",
    name: "ChromaDB",
    desc: "An open-source vector database for AI applications.",
    link: "https://www.trychroma.com/",
    type: "database",
  },
  {
    tech: "dart",
    name: "Dart",
    desc: "A client-optimized programming language for apps on multiple platforms.",
    link: "https://dart.dev/",
    type: "language",
  },
  {
    tech: "elysia",
    name: "Elysia",
    desc: "A web framework for building fast and scalable applications.",
    link: "https://elysiajs.com/",
    type: "framework",
  },
  {
    tech: "express",
    name: "Express",
    desc: "Fast, unopinionated, minimalist web framework for Node.js.",
    link: "https://expressjs.com/",
    type: "framework",
  },
  {
    tech: "fastapi",
    name: "FastAPI",
    desc: "A modern, fast web framework for building APIs with Python.",
    link: "https://fastapi.tiangolo.com/",
    type: "framework",
  },
  {
    tech: "figma",
    name: "Figma",
    desc: "A web-based design tool for UI/UX collaboration.",
    link: "https://www.figma.com/",
    type: "tools",
  },
  {
    tech: "flutter",
    name: "Flutter",
    desc: "Open-source framework for building natively compiled, multi-platform applications",
    link: "https://flutter.dev/",
    type: "framework",
  },
  {
    tech: "gemini",
    name: "Gemini",
    desc: "A family of large language models developed by Google.",
    link: "https://deepmind.google/technologies/gemini/",
    type: "tools",
  },
  {
    tech: "git",
    name: "Git",
    desc: "A distributed version-control system for tracking changes.",
    link: "https://git-scm.com/",
    type: "tools",
  },
  {
    tech: "github",
    name: "GitHub",
    desc: "A platform for hosting and reviewing code, managing projects, and building software.",
    link: "https://github.com/",
    type: "tools",
  },
  {
    tech: "html",
    name: "HTML",
    desc: "The standard markup language for documents designed to be displayed in a web browser.",
    link: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    type: "language",
  },
  {
    tech: "java",
    name: "Java",
    desc: "A class-based, object-oriented programming language.",
    link: "https://www.java.com/",
    type: "language",
  },
  {
    tech: "javascript",
    name: "JavaScript",
    desc: "A high-level, often just-in-time compiled, and multi-paradigm programming language.",
    link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    type: "language",
  },
  {
    tech: "jupyter",
    name: "Jupyter",
    desc: "An interactive notebook environment for code, data and visualization.",
    link: "https://jupyter.org/",
    type: "tools",
  },
  {
    tech: "lightgbm",
    name: "LightGBM",
    desc: "A fast gradient boosting framework based on decision trees.",
    link: "https://lightgbm.readthedocs.io/",
    type: "library",
  },
  {
    tech: "llamaindex",
    name: "LlamaIndex",
    desc: "A data framework for building LLM-powered applications.",
    link: "https://www.llamaindex.ai/",
    type: "framework",
  },
  {
    tech: "lucide",
    name: "Lucide",
    desc: "A simple, consistent icon library.",
    link: "https://lucide.dev/",
    type: "library",
  },
  {
    tech: "mongodb",
    name: "MongoDB",
    desc: "A document-oriented NoSQL database.",
    link: "https://www.mongodb.com/",
    type: "database",
  },
  {
    tech: "motion",
    name: "Motion",
    desc: "A production-grade animation library for the web.",
    link: "https://motion.dev/",
    type: "library",
  },
  {
    tech: "mysql",
    name: "MySQL",
    desc: "An open-source relational database management system.",
    link: "https://www.mysql.com/",
    type: "database",
  },
  {
    tech: "n8n",
    name: "n8n",
    desc: "AI agents and workflows automation tool.",
    link: "https://n8n.io/",
    type: "tools",
  },
  {
    tech: "nestjs",
    name: "NestJS",
    desc: "A progressive Node.js framework for building efficient, reliable and scalable server-side applications.",
    link: "https://nestjs.com/",
    type: "framework",
  },
  {
    tech: "nextAuth",
    name: "NextAuth.js",
    desc: "Authentication for Next.js applications.",
    link: "https://next-auth.js.org/",
    type: "auth",
  },
  {
    tech: "nextjs",
    name: "Next.js",
    desc: "The React framework for production.",
    link: "https://nextjs.org/",
    type: "framework",
  },
  {
    tech: "nodejs",
    name: "Node.js",
    desc: "A JavaScript runtime built on Chrome's V8 JavaScript engine.",
    link: "https://nodejs.org/",
    type: "framework",
  },
  {
    tech: "numpy",
    name: "NumPy",
    desc: "A Python library for numerical computing.",
    link: "https://numpy.org/",
    type: "library",
  },
  {
    tech: "nuqs",
    name: "Nuqs",
    desc: "Type-safe search params state manager for React.",
    link: "https://nuqs.dev/",
    type: "library",
  },
  {
    tech: "ollama",
    name: "Ollama",
    desc: "A tool for running large language models locally.",
    link: "https://ollama.com/",
    type: "tools",
  },
  {
    tech: "pandas",
    name: "pandas",
    desc: "A Python library for data manipulation and analysis.",
    link: "https://pandas.pydata.org/",
    type: "library",
  },
  {
    tech: "php",
    name: "PHP",
    desc: "A popular general-purpose scripting language especially suited to web development.",
    link: "https://www.php.net/",
    type: "language",
  },
  {
    tech: "pnpm",
    name: "pnpm",
    desc: "A fast, disk space efficient package manager.",
    link: "https://pnpm.io/",
    type: "tools",
  },
  {
    tech: "postgreSQL",
    name: "PostgreSQL",
    desc: "A powerful, open source object-relational database system.",
    link: "https://www.postgresql.org/",
    type: "database",
  },
  {
    tech: "powershell",
    name: "PowerShell",
    desc: "A task automation and configuration management framework from Microsoft.",
    link: "https://learn.microsoft.com/powershell/",
    type: "tools",
  },
  {
    tech: "prisma",
    name: "Prisma ORM",
    desc: "A next-generation ORM for Node.js and TypeScript.",
    link: "https://www.prisma.io/docs/orm",
    type: "database",
  },
  {
    tech: "python",
    name: "Python",
    desc: "A high-level, interpreted programming language with dynamic semantics.",
    link: "https://www.python.org/",
    type: "language",
  },
  {
    tech: "pytorch",
    name: "PyTorch",
    desc: "An open-source deep learning framework.",
    link: "https://pytorch.org/",
    type: "framework",
  },
  {
    tech: "react",
    name: "React",
    desc: "A JavaScript library for building user interfaces.",
    link: "https://react.dev/",
    type: "library",
  },
  {
    tech: "redis",
    name: "Redis",
    desc: "An in-memory data structure store used as a database, cache and message broker.",
    link: "https://redis.io/",
    type: "database",
  },
  {
    tech: "scikit-learn",
    name: "scikit-learn",
    desc: "A Python library for machine learning and data analysis.",
    link: "https://scikit-learn.org/",
    type: "library",
  },
  {
    tech: "shadcn-ui",
    name: "shadcn/ui",
    desc: "A component library for building user interfaces.",
    link: "https://ui.shadcn.com/",
    type: "library",
  },
  {
    tech: "socket.io",
    name: "Socket.IO",
    desc: "A library that enables low-latency, bidirectional and event-based communication.",
    link: "https://socket.io/",
    type: "library",
  },
  {
    tech: "tailwindcss",
    name: "Tailwind CSS",
    desc: "A utility-first CSS framework for rapidly building custom user interfaces.",
    link: "https://tailwindcss.com/",
    type: "library",
  },
  {
    tech: "typescript",
    name: "TypeScript",
    desc: "A typed superset of JavaScript that makes JavaScript my favorite language.",
    link: "https://www.typescriptlang.org/",
    type: "language",
  },
  {
    tech: "webrtc",
    name: "WebRTC",
    desc: "An open framework for the web that enables Real-Time Communications (RTC).",
    link: "https://webrtc.org/",
    type: "library",
  },
  {
    tech: "dotnet",
    name: ".NET",
    desc: "A free, open-source, cross-platform framework for building modern apps and powerful cloud services.",
    link: "https://dotnet.microsoft.com/",
    type: "framework",
  },
  {
    tech: "yarn",
    name: "Yarn",
    desc: "A fast, reliable, and secure dependency management tool.",
    link: "https://yarnpkg.com/",
    type: "tools",
  },
];

export default techList;

export function getTechByName(techName: string): Tech | undefined {
  const tech = techList.find((t) => t.tech === techName);
  if (!tech) {
    console.warn(`Tech with name "${techName}" not found.`);
    return undefined;
  }
  return tech;
}
