"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import { Code, Palette, Rocket, Users } from "lucide-react";
import { useRef } from "react";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: <Code className="h-6 w-6" />,
      title: "Clean Code",
      description:
        "Writing maintainable and scalable code following best practices",
      color: "from-black to-gray-600 dark:from-white dark:to-gray-400",
    },
    {
      icon: <Palette className="h-6 w-6" />,
      title: "Modern Design",
      description: "Creating beautiful and intuitive user interfaces",
      color: "from-gray-800 to-black dark:from-gray-200 dark:to-white",
    },
    {
      icon: <Rocket className="h-6 w-6" />,
      title: "Performance",
      description: "Optimizing applications for speed and efficiency",
      color: "from-black to-gray-700 dark:from-white dark:to-gray-300",
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Collaboration",
      description: "Working effectively with teams and stakeholders",
      color: "from-gray-700 to-black dark:from-gray-300 dark:to-white",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(45deg, transparent 40%, rgba(0,0,0,0.5) 50%, transparent 60%),
            linear-gradient(-45deg, transparent 40%, rgba(0,0,0,0.5) 50%, transparent 60%)
          `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating geometric shapes */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-20 right-20 w-32 h-32 border border-black/10 dark:border-white/10 rounded-full"
      />

      <motion.div
        animate={{
          rotate: -360,
          y: [0, -20, 0],
        }}
        transition={{
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-20 left-20 w-24 h-24 border border-black/10 dark:border-white/10"
        style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-black via-gray-600 to-black dark:from-white dark:via-gray-400 dark:to-white bg-clip-text text-transparent"
            animate={{ backgroundPosition: ["0%", "100%", "0%"] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            About Me
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-gradient-to-r from-black to-gray-600 dark:from-white dark:to-gray-400 mx-auto mb-8"
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Decorative elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -top-4 -left-4 w-8 h-8 border border-black/20 dark:border-white/20 rounded-full"
            />

            <h3 className="text-2xl font-semibold mb-6">
              Full Stack Developer & UI/UX Enthusiast
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm a passionate full-stack developer with over 5 years of
                experience creating digital solutions that make a difference. My
                journey started with curiosity about how websites work and
                evolved into a deep love for crafting exceptional user
                experiences.
              </p>
              <p>
                I specialize in modern web technologies including React,
                Next.js, Node.js, and TypeScript. I believe in writing clean,
                maintainable code and staying up-to-date with the latest
                industry trends and best practices.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                whileHover={{
                  scale: 1.05,
                  rotateY: 5,
                  transition: { duration: 0.3 },
                }}
              >
                <Card className="h-full hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-black/10 dark:hover:border-white/10 group overflow-hidden relative">
                  {/* Animated background */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-5"
                    animate={{
                      background: [
                        "linear-gradient(45deg, transparent, rgba(0,0,0,0.1), transparent)",
                        "linear-gradient(225deg, transparent, rgba(0,0,0,0.1), transparent)",
                        "linear-gradient(45deg, transparent, rgba(0,0,0,0.1), transparent)",
                      ],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />

                  <CardContent className="p-6 text-center">
                    <motion.div
                      className="w-12 h-12 bg-gradient-to-br from-black/10 to-gray-600/10 dark:from-white/10 dark:to-gray-400/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-black dark:text-white group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {feature.icon}
                    </motion.div>
                    <h4
                      className={`font-semibold mb-2 bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}
                    >
                      {feature.title}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
