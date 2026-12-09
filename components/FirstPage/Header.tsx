"use client";
import { useState, useEffect, useRef } from "react";
import { motion, MotionConfig } from "motion/react";
import NavBut from "./NavBut";
import Glitch from "./glitchSvg/Glitch";
import MobileMenu from "./MobileMenu";
import ModeToggle from "@/components/FirstPage/ModeToggle";
import { useMode } from "@/context/PortfolioMode";
import { portfolioHref, sectionHash } from "@/utils/portfolioLinks";

// Shared by header mounts during client navigation, reset on a new document.
let hasMountedHeader = false;

function Header({ onProjects = false }: { onProjects?: boolean }) {
  const [playIntro] = useState(() => !onProjects || !hasMountedHeader);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { mode } = useMode();
  const topMarker = useRef<HTMLSpanElement>(null);

  const home = onProjects ? portfolioHref("/", mode) : "";
  const links = {
    about: home + sectionHash("about", mode),
    work: onProjects
      ? portfolioHref("/projects", mode)
      : sectionHash("work", mode),
    contact: home + sectionHash("contact", mode),
  };

  useEffect(() => {
    hasMountedHeader = true;
    if (!topMarker.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });
    observer.observe(topMarker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <span
        ref={topMarker}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-px h-2.5"
      />
      <header className="z-50 to-the-top fixed top-0 inset-x-0 bg-transparent">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 backdrop-blur-md backdrop-brightness-40 transition-opacity duration-300 ease-in-out motion-reduce:transition-none ${
            isScrolled || isMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="flex justify-between items-center w-full p-2 md:pr-8 md:pl-6">
          <div className="flex items-center">
            <Glitch
              href={onProjects ? home : sectionHash("top", mode)}
              label={onProjects ? "Portfolio home" : "Back to the top"}
            />
          </div>

          {/* Desktop Navigation */}
          <motion.nav
            aria-label="Main navigation"
            initial={playIntro ? "hidden" : false}
            animate="visible"
            className="hidden sm:flex justify-end gap-6 lg:gap-10 h-12 items-center"
          >
            <NavBut text="About" to={links.about} D_lay={0.1} />
            <NavBut text="Work" to={links.work} D_lay={0.3} />
            <NavBut text="Contact" to={links.contact} D_lay={0.2} />
            <ModeToggle />
          </motion.nav>

          {/* Mobile Menu */}
          <MobileMenu
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            links={links}
          />
        </div>
      </header>
    </MotionConfig>
  );
}

export default Header;
