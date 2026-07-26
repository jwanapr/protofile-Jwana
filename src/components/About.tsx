import React from 'react';
import { motion } from 'framer-motion';
import { Code, Store, TrendingUp, MonitorSmartphone } from 'lucide-react';

const STATS = [
  { label: 'GPA', value: '88.08%', desc: 'Second Class Honors' },
  { label: 'Experience', value: '3+ Yrs', desc: 'Front-End & Marketing' },
  { label: 'Companies', value: '5+', desc: 'Trusted by brands' },
];

export const About = () => {
  return (
    <section id="about" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-8">
            Blending <span className="text-gradient">technical precision</span> with creative marketing instincts.
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 text-lg text-white/70 leading-relaxed mb-16">
            <p>
              I am a driven Computer Science graduate from Al-Azhar University in Gaza, 
              passionate about building immersive web experiences and high-performing Salla e-commerce stores.
            </p>
            <p>
              My dual expertise in Front-End Development and Digital Marketing allows me to 
              deliver digital products that not only look cinematic but also resonate with users 
              and drive measurable growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-glass p-8 rounded-2xl group hover:border-white/20 transition-colors"
              >
                <div className="text-4xl font-display font-bold text-white mb-2">{stat.value}</div>
                <div className="text-primary font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-white/50">{stat.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
