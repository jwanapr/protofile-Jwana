import React from 'react';
import { motion } from 'framer-motion';

const SKILL_GROUPS = [
  {
    title: 'Front-End Development',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React', 'Tailwind', 'Responsive Design', 'Git']
  },
  {
    title: 'E-Commerce',
    skills: ['Salla Store Customization', 'Zid Platform', 'Store Setup', 'UI/UX Optimization', 'Checkout Flow']
  },
  {
    title: 'Marketing & Strategy',
    skills: ['Content Creation', 'Social Media Management', 'SEO', 'Analytics', 'Brand Strategy', 'Team Leadership']
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Technical & <span className="text-gradient">Creative Arsenal</span></h2>
          <p className="text-white/60 max-w-2xl text-lg">A comprehensive toolkit spanning code, commerce, and communication.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-glass p-8 rounded-3xl relative overflow-hidden group"
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-xl font-display font-bold text-white mb-6 relative z-10">{group.title}</h3>
              
              <div className="flex flex-wrap gap-2 relative z-10">
                {group.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * j + (i * 0.2) }}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-sm text-white/80 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
