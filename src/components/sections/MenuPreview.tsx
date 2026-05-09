"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { businessData } from "@/data/businessData";

const MenuPreview = () => {
  const categories = businessData.filteredMenu?.map((section) => ({
    id: section.id,
    title: section.title,
  })) ?? [];
  const [activeCategory, setActiveCategory] = useState(categories[0]?.id ?? "");
  const activeMenu =
    businessData.filteredMenu?.find((section) => section.id === activeCategory) ??
    businessData.filteredMenu?.[0];

  return (
    <section id="menu" className="py-24 md:py-40 bg-brand-beige px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent_50%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-olive font-sans uppercase tracking-[0.3em] text-xs md:text-sm mb-6 block"
          >
            Popular Dishes
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl text-brand-charcoal font-serif mb-4"
          >
            Best Sellers from the Menu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="max-w-2xl mx-auto text-brand-charcoal/70 font-sans text-base md:text-lg leading-relaxed"
          >
            A curated selection of fan favorites, brunch classics, and crafted
            beverages sourced from the cafe&apos;s signature menu.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {businessData.popularDishes.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8 }}
              className="group bg-brand-white rounded-4xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 flex flex-col border border-brand-charcoal/5 hover:border-brand-olive/20"
            >
              <div className="relative h-64 sm:h-72 lg:h-64 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-sans uppercase tracking-[0.3em] text-brand-olive">
                    {item.category}
                  </span>
                  <span className="text-sm font-semibold text-brand-charcoal">
                    {item.price}
                  </span>
                </div>
                <h3 className="text-2xl font-serif text-brand-charcoal">
                  {item.name}
                </h3>
                <p className="text-brand-charcoal/70 font-sans text-sm leading-relaxed grow">
                  {item.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-olive font-sans">
                  <span>Popular</span>
                  <span className="block h-px w-6 bg-brand-olive" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mb-20 ">
          <div className="text-center mb-10">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-3xl md:text-4xl text-brand-charcoal font-serif mb-4"
            >
              Menu
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="max-w-2xl mx-auto text-brand-charcoal/70 font-sans text-base leading-relaxed"
            >
              Browse the full menu by category, with crisp dish descriptions and pricing.
            </motion.p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-10 overflow-x-auto pb-3">
            {categories.map((category) => {
              const active = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-w-35 rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    active
                      ? "border-brand-olive bg-brand-olive/10 text-brand-charcoal"
                      : "border-brand-charcoal/20 bg-brand-white text-brand-charcoal/80 hover:border-brand-olive hover:text-brand-charcoal"
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeMenu?.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {activeMenu?.items.map((item, index) => (
              <motion.div
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03, duration: 0.35 }}
                className="rounded-4xl border border-brand-charcoal/10 bg-brand-white p-6 shadow-sm"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h4 className="text-xl font-serif text-brand-charcoal">
                      {item.name}
                    </h4>
                    {item.description ? (
                      <p className="mt-3 text-sm text-brand-charcoal/70 leading-relaxed">
                        {item.description}
                      </p>
                    ) : null}
                  </div>
                  <span className="mt-4 text-right text-lg font-semibold text-brand-charcoal md:mt-0">
                    {item.price}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="text-center mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl text-brand-charcoal font-serif mb-6"
          >
            Chef Favorites
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto text-brand-charcoal/70 font-sans text-base leading-relaxed"
          >
            Four signature selections from the cafe&apos;s brunch collection, crafted
            to showcase seasonal flavors and wellness focused ingredients.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {businessData.menuHighlights.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="bg-brand-white p-8 group hover:bg-brand-charcoal transition-all duration-500 flex flex-col"
            >
              <span className="text-[10px] font-sans uppercase tracking-widest text-brand-olive mb-4 block group-hover:text-brand-beige">
                {item.category}
              </span>
              <h3 className="text-2xl font-serif text-brand-charcoal mb-4 group-hover:text-brand-white">
                {item.name}
              </h3>
              <p className="text-brand-charcoal/60 font-sans text-sm leading-relaxed mb-8 grow group-hover:text-white/60">
                {item.description}
              </p>
              <div className="flex justify-between items-center mt-auto">
                {/* <span className="text-lg font-sans text-brand-charcoal group-hover:text-brand-beige">
                  {item.price}
                </span> */}
                <motion.div
                  whileHover={{ x: 5 }}
                  className="w-8 h-px bg-brand-olive group-hover:bg-brand-beige"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <a
            href="https://oneoeightcafe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-sans uppercase tracking-[0.2em] border-b border-brand-charcoal py-2 hover:text-brand-olive hover:border-brand-olive transition-all duration-300"
          >
            View Full Digital Menu
          </a>
        </motion.div> */}
      </div>
    </section>
  );
};

export default MenuPreview;
