"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  ArrowDown,
  Download,
  Mail,
  Code,
  Palette,
  Rocket,
  Github,
  Linkedin,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/scrollTOSection";

export default function HeroSection() {
  const [currentTitle, setCurrentTitle] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    "Full Stack Developer",
    "AI Engineer",
    "Tech Innovator",
    "Problem Solver",
  ];

  useEffect(() => {
    const currentFullText = titles[currentTitle];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentFullText) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setCurrentTitle((prev) => (prev + 1) % titles.length);
      } else {
        setDisplayText((prev) =>
          isDeleting
            ? prev.slice(0, -1)
            : currentFullText.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitle, titles]);

  const scrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-black dark:to-gray-900"
    >
      {/* Modern Background */}
      <ModernBackground />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left Column - Enhanced Text Content */}
          <HeroContent displayText={displayText} />

          {/* Right Column - Modern Visual Element */}
          <ModernVisualElement />
        </div>
      </div>

      {/* Floating Elements */}
      <FloatingElements />

      {/* Scroll indicator */}
      <ScrollIndicator onClick={scrollToAbout} />
    </section>
  );
}

function HeroContent({ displayText }: { displayText: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-8"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-sm border border-gray-200/50 dark:border-white/20"
      >
        <Sparkles className="h-4 w-4 text-gray-800 dark:text-gray-200" />
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Available for new opportunities
        </span>
      </motion.div>

      {/* Main heading */}
      <div className="space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
        >
          <span className="block text-gray-900 dark:text-white">Hey, I'm</span>
          <span className="block bg-gradient-to-r from-gray-900 via-black to-gray-800 dark:from-white dark:via-gray-100 dark:to-gray-300 bg-clip-text text-transparent">
            Sahedul Islam
          </span>
        </motion.h1>

        {/* Animated title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 h-12 flex items-center"
        >
          <span className="mr-3">I'm a</span>
          <span className="font-semibold text-gray-900 dark:text-white">
            {displayText}
          </span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="inline-block w-1 h-8 bg-gray-900 dark:bg-white ml-2"
          />
        </motion.div>
      </div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg"
      >
        I craft exceptional digital experiences with cutting-edge technologies.
        Passionate about creating innovative solutions that make a difference.
      </motion.p>

      {/* CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <Button
          size="lg"
          className="group bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 border-0 shadow-lg hover:shadow-xl transition-all duration-300"
          onClick={() => scrollToSection("contact")}
        >
          <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
          Get In Touch
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="group border-2 border-gray-300 dark:border-gray-600 hover:border-black dark:hover:border-white hover:bg-gray-50 dark:hover:bg-gray-950/30 transition-all duration-300"
        >
          <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
          Download Resume
        </Button>
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="flex gap-4 pt-4"
      >
        {[
          { icon: Github, href: "#", label: "GitHub" },
          { icon: Linkedin, href: "#", label: "LinkedIn" },
          { icon: ExternalLink, href: "#", label: "Portfolio" },
        ].map((social, index) => (
          <motion.a
            key={social.label}
            href={social.href}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center w-12 h-12 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-sm border border-gray-200/50 dark:border-white/20 hover:border-black dark:hover:border-white transition-colors duration-300 group"
          >
            <social.icon className="h-5 w-5 text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors" />
          </motion.a>
        ))}
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200/50 dark:border-gray-700/50"
      >
        {[
          { number: "3+", label: "Years Experience" },
          { number: "50+", label: "Projects Completed" },
          { number: "15+", label: "Happy Clients" },
        ].map((stat, index) => (
          <div key={stat.label} className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
              className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-black dark:from-white dark:to-gray-300 bg-clip-text text-transparent"
            >
              {stat.number}
            </motion.div>
            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function ModernVisualElement() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5, duration: 1 }}
      className="relative flex items-center justify-center"
    >
      <div className="relative w-96 h-96">
        {/* Main geometric circles */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-black dark:border-white rounded-full opacity-20"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute inset-8 border border-black dark:border-white rounded-full opacity-30"
        />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute inset-16 border border-black dark:border-white opacity-40"
          style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        />

        {/* Floating icons */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-8 left-8 w-12 h-12 bg-black dark:bg-white rounded-lg flex items-center justify-center"
        >
          <Code className="h-6 w-6 text-white dark:text-black" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-8 right-8 w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center"
        >
          <Palette className="h-6 w-6 text-white dark:text-black" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-black dark:bg-white flex items-center justify-center"
          style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        >
          <Rocket className="h-6 w-6 text-white dark:text-black" />
        </motion.div>

        {/* Center element */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-24 h-24 bg-black dark:bg-white rounded-full flex items-center justify-center"
          >
            <span className="text-2xl font-bold text-white dark:text-black">
              SR
            </span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

function FloatingElements() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating geometric shapes */}
      <motion.div
        animate={{
          y: [0, -100, 0],
          x: [0, 50, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 w-4 h-4 bg-gradient-to-r from-gray-600 to-black rounded-full opacity-60"
      />

      <motion.div
        animate={{
          y: [0, 80, 0],
          x: [0, -30, 0],
          rotate: [0, -90, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute top-3/4 right-1/3 w-6 h-6 bg-gradient-to-r from-gray-700 to-gray-900 opacity-40"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
      />

      <motion.div
        animate={{
          y: [0, -60, 0],
          x: [0, 40, 0],
          rotate: [0, 270, 360],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
        className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-gradient-to-r from-black to-gray-600 rounded-sm opacity-50"
      />

      <motion.div
        animate={{
          y: [0, 70, 0],
          x: [0, -60, 0],
          rotate: [0, 45, 90],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
        className="absolute top-1/2 right-1/4 w-5 h-5 border-2 border-gray-600 dark:border-gray-400 opacity-30"
      />
    </div>
  );
}

function ModernBackground() {
  return (
    <div className="absolute inset-0">
      {/* Main gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 via-white/80 to-gray-100/50 dark:from-gray-950/50 dark:via-black/80 dark:to-gray-900/50" />

      {/* Animated gradient blobs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-gray-300/30 to-gray-500/30 dark:from-gray-600/20 dark:to-gray-800/20 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 0.8, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-gray-400/30 to-gray-600/30 dark:from-gray-700/20 dark:to-gray-900/20 rounded-full blur-3xl"
      />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(75, 85, 99, 0.5) 25%, rgba(75, 85, 99, 0.5) 26%, transparent 27%, transparent 74%, rgba(75, 85, 99, 0.5) 75%, rgba(75, 85, 99, 0.5) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(0, 0, 0, 0.5) 25%, rgba(0, 0, 0, 0.5) 26%, transparent 27%, transparent 74%, rgba(0, 0, 0, 0.5) 75%, rgba(0, 0, 0, 0.5) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Radial gradient for depth */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-white/20 dark:to-black/20" />
    </div>
  );
}

function ScrollIndicator({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.8 }}
      onClick={onClick}
      className="absolute bottom-8 left-1/2 transform -translate-x-1/2 group"
    >
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider">
          Scroll
        </span>
        <div className="w-6 h-10 border-2 border-gray-300 dark:border-gray-600 rounded-full flex justify-center group-hover:border-black dark:group-hover:border-white transition-colors duration-300">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-1 h-3 bg-gray-400 dark:bg-gray-500 rounded-full mt-2 group-hover:bg-black dark:group-hover:bg-white transition-colors duration-300"
          />
        </div>
      </motion.div>
    </motion.button>
  );
}
