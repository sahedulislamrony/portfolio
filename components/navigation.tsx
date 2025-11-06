"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, Github, Linkedin, Mail } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scrollTOSection";

type NavItem = {
  id: string;
  label: string;
};

type MobileNavigationProps = {
  isOpen: boolean;
  navItems: NavItem[];
  activeSection: string;
  githubURL: string;
  linkedinURL: string;
  emailURL: string;
  scrollTo: (sectionId: string) => void;
};

const navItems: NavItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const githubURL = process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com";
  const linkedinURL =
    process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://linkedin.com";
  const twitterURL = process.env.NEXT_PUBLIC_TWITTER_URL || "https://x.com/";
  const emailURL = process.env.NEXT_PUBLIC_EMAIL_URL || "#";

  const scrollTo = (sectionId: string) => {
    scrollToSection(sectionId, () => {
      setActiveSection(sectionId);
      setIsOpen(false);
    });
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section, index) => {
        if (section) {
          const { offsetTop, offsetHeight } = section;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(navItems[index].id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) return null;

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50   "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-background/80 backdrop-blur-md sm:rounded-full border-b sm:border border-border sm:mt-5">
        <div className="flex justify-between items-center h-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xl font-bold"
          >
            Portfolio
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary ${
                  activeSection === item.id
                    ? "text-primary"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="flex items-center space-x-2 ">
              <div className="w-[0.4px] h-6 bg-gray-400 mr-4" />
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-full"
              >
                <a href={githubURL} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="rounded-full"
              >
                <a href={linkedinURL} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="mr-2 rounded-full"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-full"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      <MobileNavigation
        isOpen={isOpen}
        navItems={navItems}
        activeSection={activeSection}
        githubURL={githubURL}
        linkedinURL={linkedinURL}
        emailURL={emailURL}
        scrollTo={scrollTo}
      />
    </motion.nav>
  );
}

const MobileNavigation = ({
  isOpen,
  navItems,
  activeSection,
  githubURL,
  linkedinURL,
  emailURL,
  scrollTo,
}: MobileNavigationProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-background border-t"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`block px-3 py-2 rounded-md text-base font-medium w-full text-left transition-colors hover:text-primary ${
                  activeSection === item.id
                    ? "text-primary bg-muted"
                    : "text-muted-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex justify-center space-x-4 pt-4">
              <Button variant="ghost" size="icon" asChild>
                <a href={githubURL} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={linkedinURL} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href={emailURL} target="_blank" rel="noopener noreferrer">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
