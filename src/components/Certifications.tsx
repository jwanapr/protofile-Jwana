import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    icon: <GraduationCap size={24} />,
    title: 'Bachelor in Computer Science',
    subtitle: 'Al-Azhar University, Gaza',
    desc: 'GPA 88.08% — Second Class Honors (Very Good). 2021–2025.'
  },
  {
    icon: <Award size={24} />,
    title: 'Excellence Award: Rokn Project',
    subtitle: 'Graduation Project',
    desc: 'Achieved a perfect score of 100/100 and selected among the Top Projects of the Semester.'
  },
  {
    icon: <Award size={24} />,
    title: 'Professional Training',
    subtitle: 'Multiple Organizations',
    desc: 'Completed extensive practical training at Access Line Co., ATA Foundation, and We Pro Team.'
  }
];

export const Certifications = () => {
  return (
    <section className="py-24 relative z-10 bg-background/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Education & <span className="text-gradient">Honors</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card/40 border border-white/10 p-8 rounded-3xl relative overflow-hidden group"
            >
              {/* Shine effect */}
              <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-5 group-hover:animate-[shine_1.5s]" />
              
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-white mb-6">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <div className="text-highlight text-sm font-medium mb-4">{item.subtitle}</div>
              <p className="text-white/60">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
