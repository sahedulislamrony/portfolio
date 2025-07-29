"use client";

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, MapPin, Building } from 'lucide-react';

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Senior Full Stack Developer",
      company: "Tech Solutions Inc.",
      location: "Remote",
      period: "2022 - Present",
      description: "Leading development of scalable web applications using modern technologies. Mentoring junior developers and architecting solutions for complex business requirements.",
      achievements: [
        "Led a team of 5 developers in building a multi-tenant SaaS platform",
        "Improved application performance by 40% through optimization",
        "Implemented CI/CD pipelines reducing deployment time by 60%"
      ],
      technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "AWS", "Docker"]
    },
    {
      title: "Full Stack Developer",
      company: "Digital Agency Co.",
      location: "New York, NY",
      period: "2020 - 2022",
      description: "Developed and maintained multiple client projects ranging from e-commerce platforms to corporate websites. Collaborated with design teams to create pixel-perfect implementations.",
      achievements: [
        "Built 15+ client projects with 98% client satisfaction rate",
        "Reduced development time by 30% through reusable components",
        "Mentored 3 junior developers"
      ],
      technologies: ["React", "Vue.js", "Python", "Django", "MongoDB", "Redis"]
    },
    {
      title: "Frontend Developer",
      company: "StartupXYZ",
      location: "San Francisco, CA",
      period: "2019 - 2020",
      description: "Focused on creating responsive and interactive user interfaces for a growing fintech startup. Worked closely with UX designers to implement innovative features.",
      achievements: [
        "Increased user engagement by 50% through UI/UX improvements",
        "Implemented responsive design resulting in 35% mobile traffic increase",
        "Contributed to $2M funding round success"
      ],
      technologies: ["JavaScript", "React", "SCSS", "Webpack", "Jest"]
    },
    {
      title: "Junior Web Developer",
      company: "Web Development Studio",
      location: "Austin, TX",
      period: "2018 - 2019",
      description: "Started my professional journey building websites and learning modern web development practices. Gained experience with various content management systems and frameworks.",
      achievements: [
        "Completed 20+ website projects",
        "Learned modern development workflows",
        "Contributed to open-source projects"
      ],
      technologies: ["HTML", "CSS", "JavaScript", "WordPress", "PHP", "MySQL"]
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-[0.015] dark:opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(60deg, transparent 30%, rgba(0,0,0,0.4) 50%, transparent 70%),
            linear-gradient(-60deg, transparent 30%, rgba(0,0,0,0.4) 50%, transparent 70%),
            radial-gradient(circle at 30% 70%, rgba(0,0,0,0.3) 1px, transparent 1px)
          `,
          backgroundSize: '120px 120px, 120px 120px, 60px 60px'
        }} />
      </div>
      
      {/* Animated floating elements */}
      <motion.div
        animate={{ 
          rotate: 360,
          x: [0, 30, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          rotate: { duration: 25, repeat: Infinity, ease: "linear" },
          x: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-40 right-16 w-14 h-14 border border-black/5 dark:border-white/5 rounded-full"
      />
      
      <motion.div
        animate={{ 
          rotate: -360,
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.7, 0.3]
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute bottom-40 left-16 w-10 h-10 border border-black/5 dark:border-white/5"
        style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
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
            animate={{ 
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            Work Experience
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-gradient-to-r from-black to-gray-600 dark:from-white dark:to-gray-400 mx-auto mb-8"
            animate={{ 
              scaleX: [0, 1, 0],
              rotateY: [0, 180, 360]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the impact I've made along the way
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <motion.div 
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-black via-gray-500 to-black dark:from-white dark:via-gray-500 dark:to-white md:transform md:-translate-x-px"
            animate={{
              background: [
                'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.4), rgba(0,0,0,0.8))',
                'linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8), rgba(0,0,0,0.4))',
                'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.4), rgba(0,0,0,0.8))'
              ]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <motion.div 
                  className="absolute left-4 md:left-1/2 w-4 h-4 bg-black dark:bg-white rounded-full transform -translate-x-2 md:-translate-x-2 z-10 border-2 border-white dark:border-black"
                  animate={{
                    scale: [1, 1.3, 1],
                    boxShadow: [
                      '0 0 0 0 rgba(0,0,0,0.4)',
                      '0 0 0 10px rgba(0,0,0,0.1)',
                      '0 0 0 0 rgba(0,0,0,0)'
                    ]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: index * 0.5,
                    ease: "easeInOut" 
                  }}
                />

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-12 md:ml-0`}>
                  <motion.div
                    whileHover={{ 
                      scale: 1.02,
                      rotateY: index % 2 === 0 ? 2 : -2,
                      transition: { duration: 0.3 }
                    }}
                  >
                    <Card className="hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-black/10 dark:hover:border-white/10 group relative overflow-hidden">
                      {/* Animated background effect */}
                      <motion.div
                        className="absolute inset-0 opacity-0 group-hover:opacity-5"
                        animate={{
                          background: [
                            `linear-gradient(${45 + index * 30}deg, transparent, rgba(0,0,0,0.1), transparent)`,
                            `linear-gradient(${225 + index * 30}deg, transparent, rgba(0,0,0,0.1), transparent)`,
                            `linear-gradient(${45 + index * 30}deg, transparent, rgba(0,0,0,0.1), transparent)`
                          ]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                      
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl mb-2 bg-gradient-to-r from-black to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                            {experience.title}
                          </CardTitle>
                          <div className="flex items-center text-muted-foreground mb-2">
                            <Building className="h-4 w-4 mr-2" />
                            <span className="font-medium">{experience.company}</span>
                          </div>
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4 mr-2" />
                            <span>{experience.location}</span>
                          </div>
                        </div>
                        <motion.div 
                          className="flex items-center text-sm bg-gradient-to-r from-black/5 to-gray-600/5 dark:from-white/5 dark:to-gray-400/5 px-3 py-1 rounded-full border border-black/10 dark:border-white/10"
                          whileHover={{ scale: 1.05 }}
                        >
                          <Calendar className="h-4 w-4 mr-2" />
                          {experience.period}
                        </motion.div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {experience.description}
                      </p>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Key Achievements:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {experience.achievements.map((achievement, i) => (
                            <motion.li 
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                              transition={{ delay: index * 0.2 + i * 0.1 }}
                              whileHover={{ x: 5, color: '#000' }}
                            >
                              {achievement}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech) => (
                            <motion.div
                              key={tech}
                              whileHover={{ scale: 1.1, rotate: 2 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Badge 
                                variant="secondary" 
                                className="text-xs hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 cursor-pointer"
                              >
                                {tech}
                              </Badge>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;