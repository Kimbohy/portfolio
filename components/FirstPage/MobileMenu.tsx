import { useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import NavBut from "./NavBut";
import ModeToggle from "@/components/FirstPage/ModeToggle";

function MobileMenu({
  isMenuOpen,
  setIsMenuOpen,
  links,
}: {
  isMenuOpen?: boolean;
  setIsMenuOpen: (open: boolean) => void;
  links: {
    work: string;
    about: string;
    contact: string;
  };
}) {
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isMenuOpen, setIsMenuOpen]);
  return (
    <>
      {/* Mobile Menu Button */}
      <button
        ref={buttonRef}
        type="button"
        aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={!!isMenuOpen}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className="sm:hidden p-2 text-secondary"
      >
        <motion.div
          animate={isMenuOpen ? "open" : "closed"}
          className="space-y-2"
        >
          <span
            className={`block w-8 h-0.5 bg-current transform transition-all duration-300 ${
              isMenuOpen ? "rotate-45 translate-y-2.5" : ""
            }`}
          />
          <span
            className={`block w-8 h-0.5 bg-current transition-all duration-300 ${
              isMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-8 h-0.5 bg-current transform transition-all duration-300 ${
              isMenuOpen ? "-rotate-45 -translate-y-2.5" : ""
            }`}
          />
        </motion.div>
      </button>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            ref={menuRef}
            variants={{
              hidden: { opacity: 0, y: -20 },
              visible: { opacity: 1, y: 0 },
            }}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="sm:hidden absolute top-full inset-x-0 bg-transparent backdrop-blur-lg backdrop-brightness-40"
          >
            <div className="flex flex-col items-center gap-8 py-8">
              <ModeToggle />
              <NavBut
                text="Work"
                to={links.work}
                D_lay={0.1}
                onClick={() => setIsMenuOpen(false)}
              />
              <NavBut
                text="About"
                to={links.about}
                D_lay={0.2}
                onClick={() => setIsMenuOpen(false)}
              />
              <NavBut
                text="Contact"
                to={links.contact}
                D_lay={0.3}
                onClick={() => setIsMenuOpen(false)}
              />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export default MobileMenu;
