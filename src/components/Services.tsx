import React from 'react';
import { motion } from 'framer-motion';
import { Layout, ShoppingBag, Share2, Target } from 'lucide-react';

const SERVICES = [
  {
    icon: <Layout className="w-8 h-8 text-primary" />,
    title: 'Front-End Development',
    desc: 'Pixel-perfect landing pages, responsive websites, and interactive user interfaces using modern web technologies.'
  },
  {
    icon: <ShoppingBag className="w-8 h-8 text-secondary" />,
    title: 'Salla Store Development',
    desc: 'Comprehensive store setup, custom theme design, and UX optimization to maximize your e-commerce conversions.'
  },
  {
    icon: <Share2 className="w-8 h-8 text-highlight" />,
    title: 'Social Media Marketing',
    desc: 'Data-driven content strategy, creative asset production, and community management across platforms.'
  },
  {
    icon: <Target className="w-8 h-8 text-white" />,
    title: 'E-Commerce Strategy',
    desc: 'End-to-end consulting on store architecture, product presentation, and digital brand positioning.'
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">What I <span className="text-gradient">Deliver</span></h2>
          <p className="text-white/60 text-lg">Transforming ideas into high-performing digital realities through code, commerce, and strategy.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-glass p-10 rounded-3xl hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-20 transition-opacity duration-500 scale-150 transform translate-x-8 -translate-y-8">
                {service.icon}
              </div>
              
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative z-10 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{service.title}</h3>
              <p className="text-white/60 leading-relaxed relative z-10">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
