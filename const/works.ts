export interface WorkTech {
  name: string;
  isMain?: boolean;
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectData {
  slug: string;
  title: string;
  headline: string;
  description: string;
  problem: string;
  longDescription: string;
  images: ProjectImage[];
  additionalImages?: ProjectImage[];
  coverAlt?: string;
  related: string[];
  platform?: "web" | "mobile";
  tech: WorkTech[];
  github?: string | string[];
  website?: string;
}

const lumos: ProjectData = {
  slug: "lumos",
  title: "Lumos",
  headline: "Lumos voice-controlled smart home",
  description:
    "Control smart-home devices by voice with Lumos. Compare a cloud language-model API with a local workflow using Whisper and n8n.",
  problem:
    "A smart-home controller needs to turn a spoken request into an action on a physical device.",
  longDescription:
    "Lumos explores two ways to interpret voice commands. One version uses an external language-model API. The local version combines Whisper, a locally running model and n8n workflows to control the devices.",
  related: ["local-rag-agent", "phase-android-schedule"],
  images: [
    {
      src: "/images/illustration/lumos.png",
      alt: "Diagram of voice input and connected devices in the Lumos smart home",
      width: 1698,
      height: 926,
    },
  ],
  tech: [
    { name: "n8n", isMain: true },
    { name: "python" },
    { name: "gemini" },
    { name: "flutter" },
    { name: "arduino" },
    { name: "dart" },
  ],
  github: "https://github.com/Kimbohy/lumos",
};

export const projects: ProjectData[] = [
  {
    slug: "cards-tor",
    title: "Cards-tor",
    headline: "Cards-tor playing card marketplace",
    description:
      "Browse playing-card decks in a Next.js marketplace with an Elysia API, PostgreSQL listings and an administration dashboard.",
    problem:
      "Collectors need to browse available decks, while the people maintaining the catalogue need a way to manage the same listings.",
    longDescription:
      "The storefront supports light and dark modes and user authentication. Elysia handles requests inside Next.js API routes, with Prisma and PostgreSQL behind the listings and back office.",
    related: ["ta-lenta", "video-game-sales-analytics"],
    images: [
      {
        src: "/images/cards-tor/cards_tor1.png",
        alt: "Cards-tor storefront with an ace of spades in light mode",
        width: 1917,
        height: 996,
      },
      {
        src: "/images/cards-tor/cards_tor2.png",
        alt: "Cards-tor storefront in dark mode",
        width: 1917,
        height: 996,
      },
      {
        src: "/images/cards-tor/cards_tor3.png",
        alt: "Playing-card deck listings with prices and product details",
        width: 1917,
        height: 996,
      },
      {
        src: "/images/cards-tor/cards_tor4.png",
        alt: "Cards-tor administration dashboard showing store activity",
        width: 1917,
        height: 996,
      },
    ],
    tech: [
      { name: "nextjs", isMain: true },
      { name: "elysia" },
      { name: "prisma" },
      { name: "shadcn-ui" },
      { name: "better-auth" },
      { name: "tailwindcss" },
      { name: "motion" },
      { name: "nuqs" },
      { name: "lucide" },
      { name: "bun" },
      { name: "postgreSQL" },
      { name: "typescript" },
      { name: "react" },
    ],
    github: "https://github.com/Kimbohy/Cards-tor",
    website: "https://cards-tor.vercel.app",
  },
  {
    slug: "video-game-sales-analytics",
    title: "Video Games Sales Analytics",
    headline: "Video game sales analytics dashboard",
    description:
      "Explore video game sales by region, genre and platform in a React and .NET dashboard built from a Kaggle dataset.",
    problem:
      "A table of game sales makes it hard to compare markets or follow changes across platforms.",
    longDescription:
      "Players and analysts can search the catalogue, filter the dataset and compare trends through interactive Chart.js charts. The React interface connects to a .NET backend backed by MySQL.",
    related: ["financial-health-prediction", "cards-tor"],
    images: [
      {
        src: "/images/vgsales/vgsales1.png",
        alt: "Regional video game sales dashboard with bar and pie charts",
        width: 1905,
        height: 951,
      },
      {
        src: "/images/vgsales/vgsales2.png",
        alt: "Game details displayed over the sales catalogue",
        width: 1905,
        height: 951,
      },
      {
        src: "/images/vgsales/vgsales3.png",
        alt: "Search results for games in the sales catalogue",
        width: 1905,
        height: 951,
      },
      {
        src: "/images/vgsales/vgsales4.png",
        alt: "Video game sales trends plotted over time",
        width: 1905,
        height: 951,
      },
    ],
    tech: [
      { name: "react", isMain: true },
      { name: "dotnet" },
      { name: "tailwindcss" },
      { name: "chartjs" },
      { name: "motion" },
      { name: "mysql" },
      { name: "typescript" },
      { name: "csharp" },
    ],
    github: "https://github.com/Kimbohy/video_game_sales_analytics_platform",
  },
  {
    slug: "phase-android-schedule",
    coverAlt:
      "Phase on Android showing the home-screen widget, daily time blocks and weekly schedule",
    title: "Phase",
    headline: "Phase Android schedule widget",
    description:
      "Turn a daily schedule into an Android home-screen widget with Flutter, timed blocks, weekly alarms and Pomodoro focus cycles.",
    problem:
      "A timetable is more useful during the day when the current block and the time remaining are visible on the home screen.",
    longDescription:
      "Phase turns a weekly schedule into time blocks and shows the current phase, countdown and upcoming block in an Android widget. Users can import a schedule as text, set weekly alarms and run Pomodoro focus cycles.",
    related: ["doquest", "lumos"],
    images: [
      {
        src: "/images/phase/phase1.png",
        alt: "Phase Android launch screen",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase2.png",
        alt: "Phase schedule widget on an Android home screen",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase3.png",
        alt: "Daily time blocks in the Phase schedule",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase4.png",
        alt: "Weekly schedule in Phase",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase5.png",
        alt: "Phase preferences and switches",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase6.png",
        alt: "Importing a schedule from text in Phase",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase7.png",
        alt: "Android settings for the Phase app",
        width: 1008,
        height: 2244,
      },
      {
        src: "/images/phase/phase8.png",
        alt: "Android settings dialog for Phase",
        width: 1008,
        height: 2244,
      },
    ],
    platform: "mobile",
    tech: [
      { name: "flutter", isMain: true },
      { name: "dart" },
      { name: "kotlin" },
      { name: "android" },
      { name: "riverpod" },
    ],
    github: "https://github.com/Kimbohy/phase",
  },
  {
    slug: "ta-lenta",
    title: "Ta Lenta",
    headline: "Ta Lenta collaborative learning platform",
    description:
      "Share projects, follow learning communities and discover new interests on Ta Lenta, a collaborative learning platform built with Next.js.",
    problem:
      "Learners need a shared space to publish work and find other people exploring the same subjects.",
    longDescription:
      "Members can create topic areas, share projects, interact with posts and manage a profile. Authentication and notifications support participation across the platform.",
    related: ["whatapp-messaging", "cards-tor"],
    images: [
      {
        src: "/images/talenta/talenta1.png",
        alt: "Ta Lenta landing page introducing the creative community",
        width: 1916,
        height: 892,
      },
      {
        src: "/images/talenta/talenta2.png",
        alt: "Sign-in form for the Ta Lenta platform",
        width: 1916,
        height: 892,
      },
      {
        src: "/images/talenta/talenta3.png",
        alt: "Ta Lenta community feed with projects and discussions",
        width: 1916,
        height: 892,
      },
      {
        src: "/images/talenta/talenta4.png",
        alt: "Form for proposing a new learning topic on Ta Lenta",
        width: 1916,
        height: 892,
      },
    ],
    tech: [
      { name: "nextjs", isMain: true },
      { name: "tailwindcss" },
      { name: "nextAuth" },
      { name: "motion" },
      { name: "nodejs" },
      { name: "react" },
      { name: "typescript" },
    ],
    github: "https://github.com/Kimbohy/devzilla",
    website: "https://devzilla-97iv.vercel.app",
  },
  {
    slug: "rahona-cloud-gaming",
    title: "Rahona",
    headline: "Rahona cloud gaming platform",
    description:
      "Stream emulated games from a shared library with Rahona, a cloud gaming project built with React, NestJS, Libretro and WebRTC.",
    problem:
      "Emulation can require hardware that players do not have on their own devices.",
    longDescription:
      "Rahona runs games with Libretro and streams play from the cloud. Players can sign in, choose a game, map controls and save their progress. The client and server are published in separate repositories.",
    related: ["whatapp-messaging", "video-game-sales-analytics"],
    images: [
      {
        src: "/images/rahona/rahona1.png",
        alt: "Rahona game library and selection screen",
        width: 1913,
        height: 957,
      },
      {
        src: "/images/rahona/rahona2.png",
        alt: "Play-session options over the Rahona game library",
        width: 1913,
        height: 957,
      },
      {
        src: "/images/rahona/rahona3.png",
        alt: "Kirby game streaming in the Rahona player",
        width: 1913,
        height: 957,
      },
      {
        src: "/images/rahona/rahona4.png",
        alt: "Spider-Man game running in the Rahona player",
        width: 1913,
        height: 957,
      },
    ],
    additionalImages: [
      {
        src: "/images/rahona/rahona5.png",
        alt: "Rahona control settings with keyboard mappings for the gamepad",
        width: 1913,
        height: 957,
      },
      {
        src: "/images/rahona/rahona6.png",
        alt: "Rahona player registration screen",
        width: 1913,
        height: 957,
      },
    ],
    tech: [
      { name: "react", isMain: true },
      { name: "nestjs", isMain: true },
      { name: "cpp", isMain: true },
      { name: "webrtc" },
      { name: "socket.io" },
      { name: "tailwindcss" },
      { name: "prisma" },
      { name: "postgreSQL" },
      { name: "motion" },
      { name: "typescript" },
    ],
    github: [
      "https://github.com/Kimbohy/rahona-client",
      "https://github.com/Kimbohy/rahona-server",
    ],
  },
  {
    slug: "whatapp-messaging",
    title: "Whatapp",
    headline: "Whatapp real-time messaging",
    description:
      "Exchange live chat messages in Whatapp, built with React, NestJS, Socket.IO, MongoDB and Redis.",
    problem:
      "A chat application needs to deliver new messages while keeping previous conversations available.",
    longDescription:
      "Whatapp supports authentication, chat creation and live message updates through Socket.IO. MongoDB stores application data and Redis provides caching for the NestJS backend.",
    related: ["rahona-cloud-gaming", "ta-lenta"],
    images: [
      {
        src: "/images/whatapp/whatapp1.png",
        alt: "Whatapp conversation list before a chat is selected",
        width: 1905,
        height: 951,
      },
      {
        src: "/images/whatapp/whatapp2.png",
        alt: "Open conversation with messages in Whatapp",
        width: 1905,
        height: 951,
      },
      {
        src: "/images/whatapp/whatapp3.png",
        alt: "Whatapp sign-in form",
        width: 1905,
        height: 951,
      },
      {
        src: "/images/whatapp/whatapp4.png",
        alt: "Dialog for starting a new Whatapp chat",
        width: 1905,
        height: 951,
      },
    ],
    tech: [
      { name: "react", isMain: true },
      { name: "nestjs", isMain: true },
      { name: "mongodb" },
      { name: "redis" },
      { name: "socket.io" },
      { name: "tailwindcss" },
    ],
    github: "https://github.com/Kimbohy/whatapp",
    // website: "https://whatapp.vercel.app",
  },
  {
    slug: "doquest",
    title: "DoQuest",
    headline: "DoQuest RPG task manager",
    description:
      "Manage tasks as quests in a Flutter app with a pixel-art quest log, local storage and RPG-style experience and gold rewards.",
    problem:
      "Everyday tasks can be difficult to stay engaged with when progress is only a list of check marks.",
    longDescription:
      "In DoQuest, completing a task awards experience and gold and advances the player’s level. Flutter and Riverpod power the pixel-art interface, with local persistence for tasks and progress.",
    related: ["phase-android-schedule", "rahona-cloud-gaming"],
    images: [
      {
        src: "/images/doquest/do-quest1.png",
        alt: "DoQuest pixel-art quest log and player level",
        width: 906,
        height: 700,
      },
      {
        src: "/images/doquest/do-quest2.png",
        alt: "New quest form with a description and difficulty selection",
        width: 906,
        height: 700,
      },
      {
        src: "/images/doquest/do-quest3.png",
        alt: "DoQuest level-up reward after completing a quest",
        width: 906,
        height: 700,
      },
      {
        src: "/images/doquest/do-quest4.png",
        alt: "Empty DoQuest quest log with an option to create a quest",
        width: 906,
        height: 700,
      },
    ],
    additionalImages: [
      {
        src: "/images/doquest/do-quest5.png",
        alt: "DoQuest quest editor showing the experience and gold rewards for each difficulty",
        width: 906,
        height: 700,
      },
    ],
    tech: [
      { name: "flutter", isMain: true },
      { name: "dart" },
      { name: "riverpod" },
    ],
    github: "https://github.com/Kimbohy/do_quest",
  },
  lumos,
];

export const mlProjects: ProjectData[] = [
  {
    slug: "credit-scoring",
    title: "Credit Scoring",
    headline: "Credit scoring for loan default risk",
    description:
      "Estimate loan default risk from customer financial data across African markets with a Python and scikit-learn credit scoring pipeline.",
    problem:
      "Lenders need a way to interpret default probabilities for both existing customers and new applicants across different market conditions.",
    longDescription:
      "The pipeline estimates default probability from customer financial data, then groups the probabilities into risk bands and score buckets. These outputs make the model’s estimates easier to interpret for lending decisions.",
    related: ["financial-health-prediction", "cifar-image-classification"],
    images: [
      {
        src: "/images/illustration/credit_scoring.png",
        alt: "Credit scoring illustration connecting African markets, loan data and a risk score",
        width: 1698,
        height: 926,
      },
    ],
    tech: [
      { name: "python", isMain: true },
      { name: "scikit-learn" },
      { name: "jupyter" },
      { name: "pandas" },
      { name: "numpy" },
      { name: "seaborn" },
    ],
    github: "https://github.com/Kimbohy/credit-scoring",
  },
  {
    slug: "cifar-image-classification",
    title: "CIFAR Image Classification (CNN)",
    headline: "CIFAR image classification with a PyTorch CNN",
    description:
      "Train a custom convolutional neural network in PyTorch to classify CIFAR images and evaluate its learning with accuracy and loss curves.",
    problem:
      "Small images offer limited visual detail. The task is to learn features that distinguish the classes and check how the classifier performs beyond training.",
    longDescription:
      "The training pipeline augments CIFAR images, applies regularization and saves model checkpoints. Accuracy and loss curves track how the custom CNN learns over training and evaluation.",
    related: ["gpt-2-malagasy-fine-tuning", "frog-species-prediction"],
    images: [
      {
        src: "/images/illustration/cifar_cnn.png",
        alt: "CIFAR images passing through convolutional layers to predicted classes in PyTorch",
        width: 1698,
        height: 926,
      },
    ],
    tech: [
      { name: "python", isMain: true },
      { name: "pytorch" },
      { name: "jupyter" },
      { name: "numpy" },
      { name: "pandas" },
      { name: "seaborn" },
    ],
    // github: "https://github.com/Kimbohy/cifar-cnn-pytorch",
  },
  {
    slug: "financial-health-prediction",
    title: "Financial Health Prediction (FHI)",
    headline: "Financial health prediction for SMEs",
    description:
      "Classify the financial health of small and medium-sized businesses in Southern Africa using Python, LightGBM and a composite index.",
    problem:
      "A single balance or debt figure gives an incomplete picture of how well a small business can withstand shocks.",
    longDescription:
      "The Financial Health Index groups SMEs into low, medium and high tiers. The model considers savings and assets, debt and repayment, resilience to shocks, and access to credit.",
    related: ["credit-scoring", "video-game-sales-analytics"],
    images: [
      {
        src: "/images/illustration/financial_health.png",
        alt: "Gauge and financial indicators illustrating the SME Financial Health Index",
        width: 1698,
        height: 926,
      },
    ],
    tech: [
      { name: "python", isMain: true },
      { name: "lightgbm" },
      { name: "scikit-learn" },
      { name: "pandas" },
      { name: "numpy" },
      { name: "jupyter" },
      { name: "seaborn" },
    ],
    github:
      "https://github.com/Kimbohy/dataorg-financial-health-prediction-challenge",
  },
  {
    slug: "frog-species-prediction",
    title: "EY Biodiversity (Frog) Challenge",
    headline: "Predicting frog species presence with TerraClimate",
    description:
      "Model frog species presence using TerraClimate climate and water-balance variables from the Microsoft Planetary Computer.",
    problem:
      "Biodiversity monitoring needs a way to relate the presence of a species to environmental conditions across a landscape.",
    longDescription:
      "The classification pipeline uses monthly TerraClimate variables available through the Microsoft Planetary Computer. It connects climate and water-balance signals to frog species presence for ecological monitoring.",
    related: ["cifar-image-classification", "financial-health-prediction"],
    images: [
      {
        src: "/images/illustration/biodiversity_frog.png",
        alt: "Diagram connecting TerraClimate satellite data with frog species presence",
        width: 1698,
        height: 926,
      },
    ],
    tech: [
      { name: "python", isMain: true },
      { name: "scikit-learn" },
      { name: "pandas" },
      { name: "numpy" },
      { name: "jupyter" },
      { name: "seaborn" },
    ],
    // github: "https://github.com/Kimbohy/ey-biodiversity-frog-challenge",
  },

  {
    slug: "gpt-2-malagasy-fine-tuning",
    title: "GPT-2 Malagasy Fine-Tuning",
    headline: "Fine-tuning GPT-2 for Malagasy text",
    description:
      "Adapt GPT-2 to Malagasy text with PyTorch and Transformers, from dataset preparation and tokenizer adaptation to language generation.",
    problem:
      "Generating coherent Malagasy text requires a model and vocabulary suited to the language.",
    longDescription:
      "The project prepares a Malagasy text corpus, adapts the tokenizer and fine-tunes GPT-2 with PyTorch and Transformers. Evaluation examines the coherence and lexical coverage of the generated text.",
    related: ["local-rag-agent", "cifar-image-classification"],
    images: [
      {
        src: "/images/illustration/gpt2_malagasy.png",
        alt: "Diagram of the Malagasy text dataset, GPT-2 fine-tuning pipeline and evaluation",
        width: 1698,
        height: 926,
      },
    ],
    tech: [
      { name: "python", isMain: true },
      { name: "pytorch" },
      // { name: "transformers" },
      { name: "jupyter" },
    ],
    // github: "https://github.com/Kimbohy/gpt2-malagasy",
  },
  lumos,
  {
    slug: "local-rag-agent",
    title: "Local RAG Agent",
    headline: "Local RAG agent for document question answering",
    description:
      "Ask questions about local PDFs and receive answers with source citations using FastAPI, LlamaIndex, ChromaDB and Ollama.",
    problem:
      "Users need to search their own documents and trace answers to the source while keeping processing on local infrastructure.",
    longDescription:
      "A FastAPI upload endpoint accepts PDFs. LlamaIndex chunks and embeds their contents for storage in ChromaDB. At query time, retrieved passages provide context for a model served by Ollama. New uploads are indexed incrementally without rebuilding the whole collection.",
    related: ["gpt-2-malagasy-fine-tuning", "lumos"],
    images: [
      {
        src: "/images/illustration/rag-agent.png",
        alt: "Local RAG diagram showing document ingestion, vector storage, retrieval and cited answers",
        width: 1698,
        height: 926,
      },
    ],
    tech: [
      { name: "python", isMain: true },
      { name: "fastapi" },
      { name: "llamaindex" },
      { name: "ollama" },
      { name: "chromadb" },
    ],
    github: "https://github.com/Kimbohy/rag-agent",
  },
];

// Lumos is featured in both modes and has one canonical project page.
const developmentSlugs = new Set(projects.map(({ slug }) => slug));
const mlSlugs = new Set(mlProjects.map(({ slug }) => slug));
export const devOnlyProjects = projects.filter(({ slug }) => !mlSlugs.has(slug));
export const sharedProjects = projects.filter(({ slug }) => mlSlugs.has(slug));
export const mlOnlyProjects = mlProjects.filter(
  ({ slug }) => !developmentSlugs.has(slug),
);
export const allProjects = [...projects, ...mlOnlyProjects];

export function projectDefaultMode(slug: string) {
  return developmentSlugs.has(slug) ? "dev" : "ml";
}

export function projectPath(slug: string) {
  return `/projects/${slug}`;
}

export function projectCover(slug: string) {
  return `/images/project-covers/${slug}.jpg`;
}
