import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const PROJECTS = [
  {
    title: 'Rokn',
    subtitle: 'Handmade Crafts Platform',
    desc: 'An award-winning graduation e-commerce platform (100/100) built to empower artisan and handmade business owners. Selected among top projects of the semester.',
    tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript', 'E-Commerce'],
    links: [
      { icon: <Github size={20} />, url: 'https://github.com/JwanaProgr' },
      { icon: <ExternalLink size={20} />, url: 'https://www.behance.net/jwanaProg' }
    ],
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2'
  },
  {
    title: 'Salla Store Projects',
    subtitle: 'Multiple Stores',
    desc: 'Production Salla e-commerce stores customized from the ground up — from visual identity to checkout flow optimization.',
    tags: ['Salla', 'UI/UX', 'CSS'],
    links: [
      { icon: <ExternalLink size={20} />, url: 'https://www.behance.net/jwanaProg' }
    ],
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1'
  },
  {
    title: 'Digital Marketing',
    subtitle: 'Campaign Strategies',
    desc: 'Social media strategy and content production campaigns for tech brands, driving measurable growth in engagement and reach.',
    tags: ['Marketing', 'Social Media', 'Analytics'],
    links: [
      { icon: <ExternalLink size={20} />, url: 'https://www.linkedin.com/in/jwana-ayyad-ba3bb6304/' }
    ],
    colSpan: 'md:col-span-1',
    rowSpan: 'md:row-span-1'
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Work</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`bg-card/40 border border-white/5 rounded-3xl overflow-hidden group relative flex flex-col justify-end p-8 hover:border-white/20 transition-all ${project.colSpan} ${project.rowSpan}`}
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-80 z-0" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

              <div className="relative z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-highlight text-sm font-medium mb-2">{project.subtitle}</div>
                    <h3 className="text-3xl font-display font-bold text-white">{project.title}</h3>
                  </div>
                  <div className="flex gap-3">
                    {project.links.map((link, j) => (
                      <a 
                        key={j} 
                        href={link.url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white transition-colors"
                      >
                        {link.icon}
                      </a>
                    ))}
                  </div>
                </div>
                
                <p className="text-white/60 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 bg-white/5 border border-white/10 rounded-md text-white/70">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
