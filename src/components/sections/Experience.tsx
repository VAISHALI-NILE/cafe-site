"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { businessData } from "@/data/businessData";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 md:py-40 bg-brand-white px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <span className="text-brand-olive font-sans uppercase tracking-[0.3em] text-xs md:text-sm mb-6 block">
              The Experience
            </span>
            <h2 className="text-4xl md:text-6xl text-brand-charcoal font-serif mb-10 leading-tight">
              An escape from the <br />
              <span className="italic text-brand-olive">urban rhythm.</span>
            </h2>
            <div className="space-y-6 text-brand-charcoal/70 font-sans leading-relaxed text-lg max-w-xl">
              <p>
                One O Eight is more than a cafe; it&apos;s a sanctuary designed
                for those who seek peace amidst the bustle of Pune. Our
                sprawling glass walls invite the outside in, offering a constant
                view of lush greenery that calms the mind.
              </p>
              <p>
                Inspired by the slow living culture of Bali and the minimalist
                elegance of Scandinavia, we believe in mindful food—crafted with
                fresh, high-quality ingredients and served with love.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-8">
              {businessData.features.slice(0, 4).map((feature, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-olive" />
                  <span className="text-sm font-sans uppercase tracking-widest text-brand-charcoal/80">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative h-125 md:h-175 group"
          >
            <div className="absolute inset-0 border border-brand-olive/20 translate-x-6 translate-y-6 -z-10 transition-transform duration-700 group-hover:translate-x-4 group-hover:translate-y-4" />
            <Image
              src={businessData.images.exterior}
              alt="Entrance of One O Eight Cafe"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
