import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { businessData } from "@/data/businessData";

const Footer = () => {
  return (
    <footer className="bg-brand-charcoal text-brand-white pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/10 pb-16">
        {/* Brand Column */}
        <div className="md:col-span-1">
          <Link href="/" className="text-2xl font-serif tracking-tight mb-6 block">
            ONE O EIGHT
          </Link>
          <p className="text-white/60 font-sans text-sm leading-relaxed mb-8">
            {businessData.description}
          </p>
          <div className="flex space-x-5">
            <a href={businessData.socials.instagram} className="hover:text-brand-olive transition-colors" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href={businessData.socials.facebook} className="hover:text-brand-olive transition-colors" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-brand-beige">Explore</h4>
          <ul className="space-y-4 text-sm font-sans text-white/60">
            <li><Link href="#experience" className="hover:text-white transition-colors">Our Story</Link></li>
            <li><Link href="#menu" className="hover:text-white transition-colors">The Menu</Link></li>
            <li><Link href="#gallery" className="hover:text-white transition-colors">Atmosphere</Link></li>
            <li><Link href="#reserve" className="hover:text-white transition-colors">Reservations</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-brand-beige">Visit Us</h4>
          <ul className="space-y-4 text-sm font-sans text-white/60">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="shrink-0 text-brand-olive" />
              <span>{businessData.address}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-brand-olive" />
              <span>{businessData.phone}</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-brand-olive" />
              <span>{businessData.email}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-serif text-lg mb-6 text-brand-beige">Stay Mindful</h4>
          <p className="text-white/60 font-sans text-sm mb-6">
            Join our newsletter for updates on events, workshops, and seasonal menus.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="bg-white/5 border border-white/10 px-4 py-2 w-full font-sans text-sm focus:outline-none focus:border-brand-olive transition-colors"
            />
            <button className="bg-brand-olive px-4 py-2 hover:bg-white hover:text-brand-charcoal transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 flex flex-col md:row justify-between items-center text-xs font-sans text-white/40 tracking-widest uppercase">
        <p>© {new Date().getFullYear()} {businessData.name}. All Rights Reserved.</p>
        <p className="mt-4 md:mt-0">Crafted with Mindfulness in Pune</p>
      </div>
    </footer>
  );
};

export default Footer;
