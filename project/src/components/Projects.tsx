import React from 'react';
import { Github, ExternalLink, Database, Server, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Mark_Management_Java (OOP + Database Integration)",
      description: "The Mark Management System is a Java-based application designed to manage and analyze students’ academic performance. It uses Object-Oriented Programming (OOP) principles such as encapsulation, inheritance, polymorphism, and abstraction to ensure modularity, reusability, and scalability.",
      tech: ["Java", "JSP/Servlets", "MySQL", "HTML", "CSS"],
      github: "https://github.com/Nisarga0904/Mark_Management_Java",
      demo: "https://github.com/Nisarga0904/Mark_Management_Java",
      icon: <Server className="h-6 w-6" />,
    },
    {
      title: "Currency Convertor",
      description: "The Currency Converter is a simple Java application that converts amounts from US Dollars (USD) to Indian Rupees (INR).",
      tech: ["Dart", "Flutter"],
      github: "https://github.com/Nisarga0904/CurrencyConvertor",
      demo: "https://github.com/Nisarga0904/CurrencyConvertor",
      icon: <Zap className="h-6 w-6" />,
    },
    {
      title: "GPT3 Web Application – React.js",
      description: "The GPT-3 Web Application is an interactive web-based platform developed using React.js.",
      tech: ["React.js", "JavaScript", "HTML", "CSS"],
      github: "https://github.com/Nisarga0904/GPT3",
      demo: "https://github.com/Nisarga0904/GPT3",
      icon: <Database className="h-6 w-6" />,
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my development skills and problem-solving abilities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-700 rounded-lg p-6 hover:transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-full text-white">
                  {project.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
              </div>

              <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-gray-600 text-gray-300 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                <a
                  href={project.github}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Github className="h-4 w-4" />
                  <span className="text-sm">Code</span>
                </a>
                <a
                  href={project.demo}
                  className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors duration-200"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span className="text-sm">Live Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
