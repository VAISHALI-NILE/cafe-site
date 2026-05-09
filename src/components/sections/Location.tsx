"use client";

import React from "react";
import { motion } from "framer-motion";
import { businessData } from "@/data/businessData";
import { MapPin, Clock, Phone } from "lucide-react";

const Location = () => {
  return (
    <section id="contact" className="py-24 md:py-40 bg-brand-beige px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-brand-olive font-sans uppercase tracking-[0.3em] text-xs md:text-sm mb-6 block">
              Visit Us
            </span>
            <h2 className="text-4xl md:text-6xl text-brand-charcoal font-serif mb-10 leading-tight">
              In the heart of <br />
              <span className="italic">Koregaon Park.</span>
            </h2>
            
            <div className="space-y-12 mt-12">
              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-white flex items-center justify-center rounded-full shrink-0 border border-brand-charcoal/5">
                  <MapPin size={20} className="text-brand-olive" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2 text-brand-charcoal">Location</h4>
                  <p className="text-brand-charcoal/60 font-sans text-sm leading-relaxed max-w-xs">
                    {businessData.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-white flex items-center justify-center rounded-full shrink-0 border border-brand-charcoal/5">
                  <Clock size={20} className="text-brand-olive" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2 text-brand-charcoal">Hours</h4>
                  <p className="text-brand-charcoal/60 font-sans text-sm leading-relaxed">
                    {businessData.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-6">
                <div className="w-12 h-12 bg-brand-white flex items-center justify-center rounded-full shrink-0 border border-brand-charcoal/5">
                  <Phone size={20} className="text-brand-olive" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-2 text-brand-charcoal">Get in Touch</h4>
                  <p className="text-brand-charcoal/60 font-sans text-sm leading-relaxed">
                    {businessData.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <motion.a
                href="https://www.google.com/maps/place/One+O+Eight+Lifestyle+Cafe"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block px-10 py-4 bg-brand-charcoal text-brand-white font-sans uppercase tracking-[0.2em] text-sm hover:bg-brand-olive transition-all duration-500"
              >
                Get Directions
              </motion.a>
            </div>
          </motion.div>

          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-125 md:h-162.5 w-full grayscale contrast-125 hover:grayscale-0 transition-all duration-1000 border border-brand-charcoal/5 shadow-2xl"
          >
            <iframe
              src="https://www.google.com/maps?q=18.5308432,73.9002418&hl=en&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
