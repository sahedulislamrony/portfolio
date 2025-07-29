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
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-foreground mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and personal projects
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "ghost"}
                onClick={() => setActiveCategory(category)}
                className="transition-all duration-300 hover:scale-105"
              >
                {category}
              </Button>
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
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group"
            >
              <Card className="h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 hover:scale-[1.02]">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        asChild 
                        className="transform hover:scale-110 transition-transform duration-200"
                      >
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        asChild 
                        className="transform hover:scale-110 transition-transform duration-200"
                      >
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="flex-1 flex flex-col">
                  <p className="text-muted-foreground mb-4 flex-1">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="secondary" 
                        className="text-xs hover:scale-110 transition-transform duration-200 cursor-pointer"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3} more
                      </Badge>
                    )}
                  </div>
                  
                  {/* View Details Button */}
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-105"
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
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
                              <Badge key={tech} variant="secondary" className="hover:scale-110 transition-transform duration-200">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex space-x-4 pt-4">
                          <Button asChild className="hover:scale-105 transition-transform duration-200">
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                              <Github className="mr-2 h-4 w-4" />
                              View Code
                            </a>
                          </Button>
                          <Button variant="outline" asChild className="hover:scale-105 transition-transform duration-200">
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