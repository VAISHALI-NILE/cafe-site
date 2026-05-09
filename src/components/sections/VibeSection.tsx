"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, Wifi, Leaf, Zap } from "lucide-react";
import { businessData } from "@/data/businessData";

const VibeSection = () => {
  return (
    <section id="work" className="relative py-24 md:py-40 bg-brand-charcoal overflow-hidden px-6 md:px-12">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-olive/5 -skew-x-12 translate-x-20" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="lg:col-span-7 relative h-100 md:h-150"
          >
            <Image
              src={businessData.images.lifestyle}
              alt="Lifestyle at One O Eight"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-brand-charcoal/20" />
          </motion.div>

          {/* Text Side */}
          <div className="lg:col-span-5">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-olive font-sans uppercase tracking-[0.3em] text-xs md:text-sm mb-6 block"
            >
              The Lifestyle
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl text-brand-white font-serif mb-6 leading-tight"
            >
              Where work meets <br />
              <span className="italic text-brand-olive">well-being.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="max-w-xl text-brand-white/70 font-sans text-base md:text-lg leading-relaxed mb-12"
            >
              A thoughtful oasis for focused meetings, mindful meals, and gentle creative energy in the heart of Pune.
            </motion.p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-4">
                <Wifi className="text-brand-olive" size={32} />
                <h4 className="text-brand-beige font-serif text-xl">High-Speed Hub</h4>
                <p className="text-white/50 font-sans text-sm leading-relaxed">
                  Reliable WiFi and plentiful power sockets for seamless remote work sessions.
                </p>
              </div>
              <div className="space-y-4">
                <Coffee className="text-brand-olive" size={32} />
                <h4 className="text-brand-beige font-serif text-xl">Crafted Caffeine</h4>
                <p className="text-white/50 font-sans text-sm leading-relaxed">
                  Precision-brewed specialty coffee to fuel your creative breakthroughs.
                </p>
              </div>
              <div className="space-y-4">
                <Leaf className="text-brand-olive" size={32} />
                <h4 className="text-brand-beige font-serif text-xl">Organic Energy</h4>
                <p className="text-white/50 font-sans text-sm leading-relaxed">
                  Clean, plant-forward meals that nourish your body while you work.
                </p>
              </div>
              <div className="space-y-4">
                <Zap className="text-brand-olive" size={32} />
                <h4 className="text-brand-beige font-serif text-xl">Quiet Zones</h4>
                <p className="text-white/50 font-sans text-sm leading-relaxed">
                  Tucked away corners designed for deep focus and mindful reflection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VibeSection;
