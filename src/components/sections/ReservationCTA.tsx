"use client";

import React from "react";
import { motion } from "framer-motion";

const ReservationCTA = () => {
  return (
    <section id="reserve" className="relative py-32 md:py-48 bg-brand-olive overflow-hidden px-6 md:px-12">
      {/* Decorative Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-brand-white/5 text-[20vw] font-serif whitespace-nowrap pointer-events-none select-none">
        Mindful Moments
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="text-brand-beige font-sans uppercase tracking-[0.4em] text-xs md:text-sm mb-8 block">
            Limited Seating
          </span>
          <h2 className="text-4xl md:text-7xl text-brand-white font-serif mb-12 leading-tight">
            Reserve your escape <br />
            <span className="italic">to calmness.</span>
          </h2>
          <p className="text-brand-beige/80 font-sans text-lg md:text-xl mb-16 max-w-2xl mx-auto font-light leading-relaxed">
            Join us for a slow brunch, a peaceful work session, or meaningful conversations in the heart of Koregaon Park.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
             <motion.a
              href="https://wa.me/917071081080"
              target="_blank"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-brand-white text-brand-charcoal font-sans uppercase tracking-[0.2em] text-sm hover:bg-brand-charcoal hover:text-brand-white transition-all duration-500 w-full md:w-auto shadow-xl"
            >
              WhatsApp Reservation
            </motion.a>
            <motion.a
              href="tel:07071081080"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 border border-brand-white/30 text-brand-white font-sans uppercase tracking-[0.2em] text-sm hover:bg-brand-white/10 transition-all duration-500 w-full md:w-auto"
            >
              Call to Inquire
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ReservationCTA;
