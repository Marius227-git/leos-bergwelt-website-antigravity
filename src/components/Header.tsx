"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animations for the mobile menu overlay
  const menuVariants = {
    closed: { opacity: 0, transition: { staggerChildren: 0.05, staggerDirection: -1 } },
    open: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };

  const itemVariants = {
    closed: { y: 20, opacity: 0 },
    open: { y: 0, opacity: 1 }
  };

  return (
    <>
      {/* Fixed Header */}
      <header 
        className={`fixed top-0 w-full z-50 p-4 md:px-12 md:py-6 flex justify-between items-center transition-all duration-300 ${
          scrolled ? "bg-white/80 backdrop-blur-lg border-b border-black/10 text-black shadow-sm" : "bg-transparent text-white"
        }`}
      >
        
        {/* Logo */}
        <Link href="/" className="relative h-10 w-40 md:h-12 md:w-48 flex items-center z-50">
          <Image 
            src="/images/logo/leos_bergwelt_logo_freigestellt.png" 
            alt="Leos Bergwelt Logo" 
            fill 
            className="object-contain object-left drop-shadow-sm" 
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 uppercase tracking-[0.2em] text-xs font-medium">
          <Link href="/zimmer" className={`transition-colors relative group hover:text-[#4B5C51] ${scrolled ? 'text-black' : 'text-white'}`}>
            Zimmer
            <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#4B5C51] transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/allgaeu-erleben" className={`transition-colors relative group hover:text-[#4B5C51] ${scrolled ? 'text-black' : 'text-white'}`}>
            Allgäu Erleben
            <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#4B5C51] transition-all group-hover:w-full"></span>
          </Link>
          <Link href="/kontakt" className={`transition-colors relative group hover:text-[#4B5C51] ${scrolled ? 'text-black' : 'text-white'}`}>
            Kontakt
            <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#4B5C51] transition-all group-hover:w-full"></span>
          </Link>
          <Link href="#buchung" className={`px-6 py-3 rounded-full transition-all shadow-lg hover:scale-105 active:scale-95 ${scrolled ? 'bg-[#4B5C51] text-white hover:bg-[#3d4b42]' : 'bg-white text-black hover:bg-gray-100'}`}>
            Jetzt Buchen
          </Link>
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden z-50 flex flex-col gap-1.5 p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <motion.div 
            animate={isOpen ? { rotate: 45, y: 7, backgroundColor: "#2A2B2A" } : { rotate: 0, y: 0, backgroundColor: scrolled ? "#000" : "#fff" }}
            className="w-6 h-px transition-colors"
          />
          <motion.div 
            animate={isOpen ? { opacity: 0 } : { opacity: 1, backgroundColor: scrolled ? "#000" : "#fff" }}
            className="w-6 h-px transition-colors"
          />
          <motion.div 
            animate={isOpen ? { rotate: -45, y: -7, backgroundColor: "#2A2B2A" } : { rotate: 0, y: 0, backgroundColor: scrolled ? "#000" : "#fff" }}
            className="w-6 h-px transition-colors"
          />
        </button>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-[#DFE2E5] text-[#2A2B2A] flex flex-col items-center justify-center min-h-screen"
          >
            <motion.nav 
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col items-center gap-8 text-center"
            >
              <motion.div variants={itemVariants}>
                <Link href="/" onClick={() => setIsOpen(false)} className="font-serif italic text-4xl hover:text-[#4B5C51] transition-colors">Startseite</Link>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link href="/zimmer" onClick={() => setIsOpen(false)} className="font-serif italic text-4xl hover:text-[#4B5C51] transition-colors">Zimmer</Link>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link href="/allgaeu-erleben" onClick={() => setIsOpen(false)} className="font-serif italic text-4xl hover:text-[#4B5C51] transition-colors">Allgäu Erleben</Link>
              </motion.div>
              <motion.div variants={itemVariants}>
                <Link href="/kontakt" onClick={() => setIsOpen(false)} className="font-serif italic text-4xl hover:text-[#4B5C51] transition-colors">Kontakt</Link>
              </motion.div>
              <motion.div variants={itemVariants} className="mt-8">
                <Link href="#buchung" onClick={() => setIsOpen(false)} className="bg-[#4B5C51] text-white px-8 py-4 rounded-full uppercase tracking-widest text-xs font-semibold shadow-2xl hover:bg-[#3d4b42]">
                  Verfügbarkeit Prüfen
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
