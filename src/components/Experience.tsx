import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const EXPERIENCE = [
  {
    title: 'Digital Marketing Employee',
    company: 'Madar Tech Co-working Space',
    date: 'Jan 2026 – Present',
    desc: 'Brand ambassador, social media management, digital marketing strategies, content publishing.',
  },
  {
    title: 'Salla Specialist & Team Manager',
    company: 'Rubik Marketing Solutions',
    date: 'Nov 2024 – Present',
    desc: 'Salla store customization and management, team leadership, AI-assisted marketing, brand ambassador.',
  },
  {
    title: 'Marketing & Salla Specialist',
    company: 'We Pro Team – ATA Company',
    date: 'Aug 2023 – Oct 2023',
    desc: 'Digital marketing team member, Salla store management, content creation, brand ambassador.',
  },
  {
    title: 'Front-End & Marketing Intern',
    company: 'ATA Foundation',
    date: 'Jul 2023 – Aug 2023',
    desc: 'UI development basics, digital marketing fundamentals, teamwork & leadership.',
  },
  {
    title: 'Front-End Developer Intern',
    company: 'Access Line Company',
    date: 'Aug 2022 – Dec 2022',
    desc: 'HTML, CSS, Bootstrap — building and improving user interfaces.',
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="text-gradient">Journey</span></h2>
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent opacity-30" />

          {EXPERIENCE.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`relative flex items-center justify-between md:justify-normal mb-12 md:mb-20 ${
                i % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-[20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-card border-2 border-primary z-10 flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.5)]">
                <Briefcase size={16} className="text-highlight" />
              </div>

              {/* Content Card */}
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-40px)] ${
                i % 2 === 0 ? 'md:pl-10' : 'md:pr-10 text-left md:text-right'
              }`}>
                <div className="bg-glass p-6 md:p-8 rounded-3xl hover:border-white/10 transition-colors group">
                  <div className="text-sm text-highlight font-medium mb-2">{item.date}</div>
                  <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                  <div className="text-primary font-medium mb-4">{item.company}</div>
                  <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
