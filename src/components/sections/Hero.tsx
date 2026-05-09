"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { businessData } from "@/data/businessData";

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={businessData.images.hero}
          alt="One O Eight Lifestyle Cafe Interior"
          fill
          className="object-cover scale-105"
          priority
        />
        <div className="absolute inset-0 bg-brand-charcoal/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, filter: "blur(20px)", y: 30 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-brand-white/80 font-sans uppercase tracking-[0.4em] text-xs md:text-sm mb-6 block">
            Koregaon Park, Pune
          </span>
          <h1 className="text-5xl md:text-8xl text-brand-white font-serif mb-8 leading-[1.1] text-balance">
            Slow Mornings.<br />
            Mindful Food.
          </h1>
          <p className="text-brand-white/90 font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            {businessData.tagline}
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-brand-olive text-brand-white font-sans uppercase tracking-[0.2em] text-sm hover:bg-brand-white hover:text-brand-charcoal transition-all duration-500 w-full md:w-auto"
            >
              Explore Menu
            </motion.a>
            <motion.a
              href="#reserve"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-brand-white/30 text-brand-white font-sans uppercase tracking-[0.2em] text-sm backdrop-blur-sm hover:bg-brand-white/10 transition-all duration-500 w-full md:w-auto"
            >
              Reserve a Table
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-brand-white/40 font-sans text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-white/60 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
