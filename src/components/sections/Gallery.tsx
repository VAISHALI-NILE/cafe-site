"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { businessData } from "@/data/businessData";

const Gallery = () => {
  const galleryImages = [
    { src: businessData.images.hero, alt: "Cafe Interior", span: "col-span-1 lg:col-span-4 lg:row-span-2" },
    { src: businessData.images.food, alt: "Signature Smoothie Bowl", span: "col-span-1 lg:col-span-2" },
    { src: businessData.images.lifestyle, alt: "Inspirational Wall", span: "col-span-1 lg:col-span-2" },
    { src: businessData.images.exterior, alt: "Cafe Entrance", span: "col-span-1 lg:col-span-2" },
    { src: "https://images.unsplash.com/photo-1542372147193-a7aca54189cd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29mZmVlJTIwc2hvcHxlbnwwfHwwfHx8MA%3D%3D", alt: "Cozy Reading Corner", span: "col-span-1 lg:col-span-2" },
    { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1600&q=80", alt: "Artisanal Coffee Setup", span: "col-span-1 lg:col-span-2" },
  ];

  return (
    <section id="gallery" className="py-24 md:py-40 bg-brand-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-olive font-sans uppercase tracking-[0.3em] text-xs md:text-sm mb-6 block"
            >
              The Atmosphere
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl text-brand-charcoal font-serif"
            >
              Captured moments of <span className="italic">calmness.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mt-6 text-base text-brand-charcoal/70 font-sans leading-relaxed"
            >
              Discover the vibrant yet peaceful corners of One O Eight, where every detail is designed for mindful mornings and cozy catch-ups.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center space-x-4 pb-4"
          >
            <span className="text-xs font-sans uppercase tracking-widest text-brand-charcoal/40">
              Scroll to Explore
            </span>
            <div className="w-20 h-px bg-brand-charcoal/10" />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 lg:h-190">
          {galleryImages.map((image, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.9 }}
              className={`${image.span} relative overflow-hidden rounded-4xl border border-brand-charcoal/10 shadow-2xl group`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-[2s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-charcoal/75 via-brand-charcoal/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-[10px] uppercase tracking-[0.35em] text-brand-beige/80 mb-2">
                  One O Eight
                </p>
                <h3 className="text-2xl font-serif leading-tight">
                  {image.alt}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
