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
    <section id="experience" className="py-20 bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Work Experience
          </h2>
          <div className="w-20 h-1 bg-foreground mx-auto mb-8" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the impact I've made along the way
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:transform md:-translate-x-px" />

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
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-foreground rounded-full transform -translate-x-2 md:-translate-x-2 z-10 border-2 border-background" />

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} ml-12 md:ml-0`}>
                  <Card className="hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-2 hover:border-foreground/20">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <CardTitle className="text-xl mb-2 text-foreground">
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
                        <div className="flex items-center text-sm bg-muted px-3 py-1 rounded-full border border-border">
                          <Calendar className="h-4 w-4 mr-2" />
                          {experience.period}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <p className="text-muted-foreground leading-relaxed">
                        {experience.description}
                      </p>
                      
                      <div>
                        <h4 className="font-semibold mb-2 text-foreground">Key Achievements:</h4>
                        <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                          {experience.achievements.map((achievement, i) => (
                            <li key={i} className="hover:text-foreground transition-colors duration-200">
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2 text-foreground">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech) => (
                            <Badge 
                              key={tech}
                              variant="secondary" 
                              className="text-xs hover:scale-110 hover:bg-foreground hover:text-background transition-all duration-200 cursor-pointer"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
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