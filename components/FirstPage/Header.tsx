"use client";
import { useState, useEffect, useRef } from "react";
import NavBut from "./NavBut";
import Glitch from "./glitchSvg/Glitch";
import MobileMenu from "./MobileMenu";
import ModeToggle from "@/components/FirstPage/ModeToggle";
import { useMode } from "@/context/PortfolioMode";

function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { mode } = useMode();
  const topMarker = useRef<HTMLSpanElement>(null);

  const links =
    mode === "ml"
      ? {
          about: "#about-ml",
          work: "#work-ml",
          contact: "#contact-ml",
        }
      : {
          about: "#about",
          work: "#work",
          contact: "#contact",
        };

  useEffect(() => {
    if (!topMarker.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });
    observer.observe(topMarker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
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
            <Glitch href={mode === "ml" ? "#top-ml" : "#top"} />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex justify-end gap-6 lg:gap-10 h-12 items-center">
            <NavBut text="About" to={links.about} D_lay={0.1} />
            <NavBut text="Work" to={links.work} D_lay={0.3} />
            <NavBut text="Contact" to={links.contact} D_lay={0.2} />
            <ModeToggle />
          </nav>

          {/* Mobile Menu */}
          <MobileMenu
            isMenuOpen={isMenuOpen}
            setIsMenuOpen={setIsMenuOpen}
            links={links}
          />
        </div>
      </header>
    </>
  );
}

export default Header;
