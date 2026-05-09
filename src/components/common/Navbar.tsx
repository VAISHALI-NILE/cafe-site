"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Experience", href: "#experience" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Work", href: "#work" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out px-6 md:px-12 py-6",
        isScrolled
          ? "bg-brand-beige/80 backdrop-blur-lg py-4 shadow-sm"
          : "bg-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          {/* <Image
            src={businessData.images.logo}
            alt="One O Eight Logo"
            width={40}
            height={40}
            className="rounded-full"
          /> */}
          <span className="text-2xl md:text-3xl font-serif tracking-tight text-brand-charcoal">
            ONE O EIGHT
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-sans uppercase tracking-[0.2em] text-brand-charcoal/70 hover:text-brand-olive transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#reserve"
            className="px-6 py-2 bg-brand-olive text-brand-white text-sm font-sans uppercase tracking-[0.2em] hover:bg-brand-charcoal transition-all duration-300"
          >
            Reserve
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-charcoal"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-beige border-t border-brand-charcoal/5 px-6 py-10 flex flex-col items-center space-y-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-2xl font-serif text-brand-charcoal"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#reserve"
              className="w-full text-center py-4 bg-brand-olive text-brand-white font-sans uppercase tracking-[0.2em]"
              onClick={() => setMobileMenuOpen(false)}
            >
              Reserve a Table
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
