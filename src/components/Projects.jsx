import React from 'react';
import Section from './Section';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'WeCare Skin Care Product Sale System',
      description: 'Python-based system for product sales, stock updates, billing (Buy 3 Get 1 free), and file handling.',
      tech: ['Python'],
      github: 'https://github.com/YamKumari',
      image: 'https://placehold.co/600x400/e2e8f0/475569?text=WeCare+System'
    },
    {
      title: 'Gym Management System',
      description: 'Java Swing GUI for member registration, membership activation, and premium/regular member handling.',
      tech: ['Java Swing', 'Java'],
      github: 'https://github.com/YamKumari',
      image: 'https://placehold.co/600x400/e2e8f0/475569?text=Gym+Management'
    }
  ];

  return (
    <Section id="projects" className="bg-transparent border border-gray-800 rounded-3xl my-12 py-16 md:py-24">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Featured Projects</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="group bg-[#111] rounded-2xl overflow-hidden border border-gray-800 shadow-sm card-hover"
            >
              <div className="relative h-48 overflow-hidden bg-[#1a1a1a]">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-gray-300 line-clamp-3 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="pt-4 flex items-center gap-3 border-t border-gray-800">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-blue-600 transition-colors"
                  >
                    <FaGithub size={18} />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Projects;
