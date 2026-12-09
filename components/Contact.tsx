import { profiles } from "@/const/profile";
import { BookOpen } from "lucide-react";
import Messaging from "./Contact/Messaging";
import Image from "next/image";

const linkClassName =
  "inline-flex min-h-11 min-w-11 items-center justify-center gap-2 transition-opacity hover:opacity-80";

function Contact({
  sectionId = "contact",
}: {
  mode?: "dev" | "ml";
  sectionId?: string;
}) {
  return (
    <div id={sectionId} className="min-h-screen bg-background pt-20 pb-8">
      <h2
        data-reveal="heading"
        className="p-3 md:p-5 text-4xl md:text-6xl text-secondary bg-background"
      >
        Contact
      </h2>

      <Messaging>
        <div
          data-reveal
          className="flex flex-wrap items-center justify-end text-lg whitespace-nowrap md:gap-x-4 lg:gap-x-7 lg:text-2xl"
        >
          <a
            href={profiles.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <Image
              src="/images/icons/github_b.svg"
              alt="GitHub"
              width={28}
              height={28}
            />
            <span className="sr-only md:not-sr-only">/Kimbohy</span>
          </a>
          <a
            href={profiles.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <Image
              src="/images/icons/linkedin.svg"
              alt="LinkedIn"
              width={28}
              height={28}
            />
            <span className="sr-only md:not-sr-only">
              /in/lovatiana-rabarijaona
            </span>
          </a>
          <a
            href="/rickroll"
            target="_blank"
            rel="nofollow noopener noreferrer"
            className={linkClassName}
          >
            <BookOpen size={28} />
            <span className="sr-only md:not-sr-only">/rickroll</span>
          </a>
        </div>
      </Messaging>
    </div>
  );
}

export default Contact;
