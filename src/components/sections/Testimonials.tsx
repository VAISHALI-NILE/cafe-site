"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ashish Singh",
    text: "This place is an absolute delight for breakfast and brunch lovers! What makes it special is the beautiful mix of foreign travelers and locals.",
    role: "Local Guide",
  },
  {
    name: "Ashwini Sahay",
    text: "A great cafe at a great location. We were looking for a calm and quiet place to have lunch and complete our work for the day as well. Found a place with power sockets easily.",
    role: "Digital Nomad",
  },
  {
    name: "Sho",
    text: "Every bite was a highlight. You can tell the ingredients are fresh and high-quality. Truly a culinary treat!",
    role: "Food Connoisseur",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 md:py-40 bg-brand-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-olive font-sans uppercase tracking-[0.3em] text-xs md:text-sm mb-6 block"
          >
            Community Voices
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl text-brand-charcoal font-serif"
          >
            Loved by <span className="italic">locals & travelers.</span>
      
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative p-10 border border-brand-charcoal/5 hover:border-brand-olive/20 transition-all duration-500 bg-brand-beige/20"
            >
              <Quote className="text-brand-olive/20 absolute top-8 right-8" size={40} />
              <div className="flex mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-brand-olive fill-brand-olive mr-1" />
                ))}
              </div>
              <p className="text-brand-charcoal/80 font-serif text-xl leading-relaxed mb-10 italic">
                &quot;{item.text}&quot;
              </p>
              <div>
                <h4 className="font-sans font-bold text-sm uppercase tracking-widest text-brand-charcoal">
                  {item.name}
                </h4>
                <p className="font-sans text-xs text-brand-olive uppercase tracking-[0.2em] mt-1">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             className="flex items-center justify-center space-x-6"
          >
            <div className="h-[1px] w-12 bg-brand-charcoal/10" />
            <span className="font-sans text-xs uppercase tracking-[0.4em] text-brand-charcoal/40">
              4.3 Stars on Google Reviews
            </span>
            <div className="h-[1px] w-12 bg-brand-charcoal/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
