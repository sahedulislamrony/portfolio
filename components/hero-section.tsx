"use client";

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowDown, Download, Mail, Code, Palette, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const [currentTitle, setCurrentTitle] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = [
    "Full Stack Developer",
    "Clean Code Advocate", 
    "Team Collaborator",
    "Problem Solver"
  ];

  useEffect(() => {
    const currentFullText = titles[currentTitle];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentFullText) {
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setCurrentTitle((prev) => (prev + 1) % titles.length);
      } else {
        setDisplayText(prev => 
          isDeleting 
            ? prev.slice(0, -1)
            : currentFullText.slice(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentTitle, titles]);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-white dark:bg-black">
      {/* Geometric Pattern Background */}
      <div className="absolute inset-0">
        {/* Main geometric grid */}
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(0,0,0,0.8) 25%, rgba(0,0,0,0.8) 26%, transparent 27%, transparent 74%, rgba(0,0,0,0.8) 75%, rgba(0,0,0,0.8) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(0,0,0,0.8) 25%, rgba(0,0,0,0.8) 26%, transparent 27%, transparent 74%, rgba(0,0,0,0.8) 75%, rgba(0,0,0,0.8) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '80px 80px'
          }} />
        </div>
        
        {/* Diagonal stripes */}
        <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              repeating-linear-gradient(
                45deg,
                transparent,
                transparent 10px,
                rgba(0,0,0,0.6) 10px,
                rgba(0,0,0,0.6) 11px
              )
            `
          }} />
        </div>
        
        {/* Hexagonal pattern */}
        <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              radial-gradient(circle at 50% 50%, rgba(0,0,0,0.4) 2px, transparent 2px),
              radial-gradient(circle at 25% 25%, rgba(0,0,0,0.3) 1px, transparent 1px),
              radial-gradient(circle at 75% 75%, rgba(0,0,0,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px, 30px 30px, 30px 30px',
            backgroundPosition: '0 0, 15px 15px, 45px 45px'
          }} />
        </div>
        
        {/* Triangular pattern overlay */}
        <div className="absolute inset-0 opacity-[0.01] dark:opacity-[0.02]">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(60deg, transparent 33%, rgba(0,0,0,0.5) 33%, rgba(0,0,0,0.5) 66%, transparent 66%),
              linear-gradient(-60deg, transparent 33%, rgba(0,0,0,0.5) 33%, rgba(0,0,0,0.5) 66%, transparent 66%)
            `,
            backgroundSize: '40px 70px'
          }} />
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="inline-block"
              >
                <span className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black text-sm font-medium rounded-full">
                  Welcome to my portfolio
                </span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
              >
                <span className="block text-black dark:text-white">
                  Sahedul
                </span>
                <span className="block bg-gradient-to-r from-black via-gray-600 to-black dark:from-white dark:via-gray-400 dark:to-white bg-clip-text text-transparent">
                  Islam Rony
                </span>
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 h-12 flex items-center"
              >
                <span className="inline-block min-w-0">
                  {displayText}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block w-1 h-8 bg-black dark:bg-white ml-2"
                />
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-lg"
              >
                Crafting exceptional digital experiences with modern technologies. 
                Passionate about clean code, innovative solutions, and collaborative development.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" className="group bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200">
                <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                Let's Connect
              </Button>
              <Button size="lg" variant="outline" className="group border-2 border-black dark:border-white">
                <Download className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                Download CV
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200 dark:border-gray-800"
            >
              {[
                { number: "5+", label: "Years" },
                { number: "50+", label: "Projects" },
                { number: "20+", label: "Clients" }
              ].map((stat, index) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-black dark:text-white">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Geometric Design */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-96 h-96">
              {/* Main geometric shape */}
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
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
              />
              
              {/* Floating icons */}
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                  rotate: [0, 10, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 left-8 w-12 h-12 bg-black dark:bg-white rounded-lg flex items-center justify-center"
              >
                <Code className="h-6 w-6 text-white dark:text-black" />
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, 20, 0],
                  rotate: [0, -10, 0]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 right-8 w-12 h-12 bg-black dark:bg-white rounded-full flex items-center justify-center"
              >
                <Palette className="h-6 w-6 text-white dark:text-black" />
              </motion.div>
              
              <motion.div
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 15, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-black dark:bg-white flex items-center justify-center"
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
              >
                <Rocket className="h-6 w-6 text-white dark:text-black" />
              </motion.div>
              
              {/* Center element */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-24 h-24 bg-black dark:bg-white rounded-full flex items-center justify-center"
                >
                  <span className="text-2xl font-bold text-white dark:text-black">SR</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors group"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="group-hover:scale-110 transition-transform"
        >
          <ArrowDown className="h-6 w-6" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;