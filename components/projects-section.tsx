"use client";

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ExternalLink, Github, Eye } from 'lucide-react';

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with modern design and seamless user experience.",
      fullDescription: "A comprehensive e-commerce platform built with Next.js 14, featuring user authentication, product management, shopping cart functionality, payment integration with Stripe, and an admin dashboard. The platform includes advanced features like product filtering, search functionality, wishlist, and order tracking.",
      image: "https://images.pexels.com/photos/230554/pexels-photo-230554.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "TailwindCSS"],
      github: "https://github.com",
      demo: "https://demo.com",
      category: "Full Stack"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates and team features.",
      fullDescription: "A comprehensive task management solution designed for teams and individuals. Features include real-time collaboration, project organization, deadline tracking, file attachments, team chat, and detailed analytics. Built with modern technologies to ensure smooth performance and scalability.",
      image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Material-UI"],
      github: "https://github.com",
      demo: "https://demo.com",
      category: "Full Stack"
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A beautiful weather application with detailed forecasts and interactive maps.",
      fullDescription: "An intuitive weather dashboard providing comprehensive weather information including current conditions, 7-day forecasts, weather maps, and historical data. Features location-based weather, favorite locations, weather alerts, and responsive design for all devices.",
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["React", "TypeScript", "Chart.js", "OpenWeather API", "Styled Components"],
      github: "https://github.com",
      demo: "https://demo.com",
      category: "Frontend"
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "A modern, responsive portfolio website with smooth animations and dark mode.",
      fullDescription: "A sophisticated portfolio website showcasing projects, skills, and experience. Features include smooth scroll animations, dark/light mode toggle, contact form with email integration, responsive design, and optimized performance. Built with the latest web technologies for the best user experience.",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Next.js", "Framer Motion", "TailwindCSS", "TypeScript"],
      github: "https://github.com",
      demo: "https://demo.com",
      category: "Frontend"
    },
    {
      id: 5,
      title: "API Gateway Service",
      description: "A scalable microservices API gateway with authentication and rate limiting.",
      fullDescription: "A robust API gateway service designed to handle microservices architecture. Includes features like request routing, authentication, rate limiting, logging, monitoring, and service discovery. Built with high availability and scalability in mind, supporting thousands of concurrent requests.",
      image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Node.js", "Express", "Redis", "Docker", "Kubernetes", "PostgreSQL"],
      github: "https://github.com",
      demo: "https://demo.com",
      category: "Backend"
    },
    {
      id: 6,
      title: "Data Analytics Dashboard",
      description: "An interactive dashboard for visualizing and analyzing complex datasets.",
      fullDescription: "A powerful data analytics dashboard that processes and visualizes large datasets in real-time. Features include interactive charts, customizable widgets, data filtering, export functionality, and real-time updates. Designed for business intelligence and decision-making processes.",
      image: "https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=600",
      technologies: ["Python", "Django", "React", "D3.js", "PostgreSQL", "Celery"],
      github: "https://github.com",
      demo: "https://demo.com",
      category: "Full Stack"
    }
  ];

  const categories = ["All", "Full Stack", "Frontend", "Backend"];
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(30deg, transparent 40%, rgba(0,0,0,0.3) 50%, transparent 60%),
            linear-gradient(150deg, transparent 40%, rgba(0,0,0,0.3) 50%, transparent 60%),
            radial-gradient(circle at 70% 30%, rgba(0,0,0,0.2) 2px, transparent 2px)
          `,
          backgroundSize: '80px 80px, 80px 80px, 40px 40px'
        }} />
      </div>
      
      {/* Floating geometric elements */}
      <motion.div
        animate={{ 
          rotate: 360,
          x: [0, 50, 0],
          y: [0, -30, 0]
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          x: { duration: 8, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute top-20 left-20 w-20 h-20 border border-black/5 dark:border-white/5 rounded-full"
      />
      
      <motion.div
        animate={{ 
          rotate: -360,
          scale: [1, 1.3, 1]
        }}
        transition={{ 
          rotate: { duration: 35, repeat: Infinity, ease: "linear" },
          scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }}
        className="absolute bottom-32 right-32 w-16 h-16 border border-black/5 dark:border-white/5"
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
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            className="w-20 h-1 bg-gradient-to-r from-black to-gray-600 dark:from-white dark:to-gray-400 mx-auto mb-8"
          />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg border-2 border-black/5 dark:border-white/5">
            {categories.map((category) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={activeCategory === category ? "default" : "ghost"}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-md transition-all duration-300 ${
                    activeCategory === category 
                      ? 'bg-black text-white dark:bg-white dark:text-black' 
                      : 'hover:bg-black/10 dark:hover:bg-white/10'
                  }`}
                >
                  {category}
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
              whileHover={{ 
                y: -15,
                rotateY: 5,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="group"
            >
              <Card className="h-full overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-black/10 dark:hover:border-white/10 relative">
                {/* Animated border effect */}
                <motion.div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100"
                  animate={{
                    background: [
                      'linear-gradient(0deg, transparent, rgba(0,0,0,0.1), transparent)',
                      'linear-gradient(90deg, transparent, rgba(0,0,0,0.1), transparent)',
                      'linear-gradient(180deg, transparent, rgba(0,0,0,0.1), transparent)',
                      'linear-gradient(270deg, transparent, rgba(0,0,0,0.1), transparent)',
                      'linear-gradient(0deg, transparent, rgba(0,0,0,0.1), transparent)'
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                <div className="relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{
                      x: ['-100%', '200%']
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 3
                    }}
                  />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <motion.div 
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center"
                    initial={{ backdropFilter: 'blur(0px)' }}
                    whileHover={{ backdropFilter: 'blur(2px)' }}
                  >
                    <div className="flex space-x-4">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Button size="sm" variant="secondary" asChild className="hover:bg-white hover:text-black transition-colors">
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Button size="sm" variant="secondary" asChild className="hover:bg-white hover:text-black transition-colors">
                          <a href={project.demo} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl bg-gradient-to-r from-black to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, techIndex) => (
                      <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: techIndex * 0.1 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge variant="secondary" className="text-xs hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                          {tech}
                        </Badge>
                      </motion.div>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button variant="outline" className="w-full group border-2 hover:border-black dark:hover:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300">
                          <Eye className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                          View Details
                        </Button>
                      </motion.div>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{project.title}</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-64 object-cover rounded-lg"
                        />
                        <p className="text-muted-foreground leading-relaxed">
                          {project.fullDescription}
                        </p>
                        <div>
                          <h4 className="font-semibold mb-2">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <Badge key={tech} variant="secondary">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex space-x-4 pt-4">
                          <Button asChild>
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-2 h-4 w-4" />
                              View Code
                            </a>
                          </Button>
                          <Button variant="outline" asChild>
                            <a href={project.demo} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live Demo
                            </a>
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;