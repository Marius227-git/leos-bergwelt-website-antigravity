"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ChevronDown } from 'lucide-react';

export default function Concept1Page() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Hero Image transforms
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);
  const backgroundRadius = useTransform(scrollYProgress, [0, 1], ["0px", "24px"]);
  
  // Text transforms
  const titleY = useTransform(scrollYProgress, [0, 0.5], ["0%", "150%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div className="bg-[#1A1E24] text-[#F8F9FA] min-h-screen font-sans selection:bg-[#8A5A44] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50 mix-blend-difference">
        <Link href="/" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
          <ArrowLeft size={20} />
          <span className="text-sm font-medium tracking-widest uppercase">Back</span>
        </Link>
        <div className="font-serif text-xl tracking-widest">LEOS BERGWELT</div>
        <button className="text-sm font-medium tracking-widest uppercase hover:underline underline-offset-4">Menu</button>
      </nav>

      {/* Scrollytelling Hero Area */}
      <div ref={containerRef} className="h-[200vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#1A1E24]">
          <motion.div 
            style={{ 
              scale: backgroundScale, 
              y: backgroundY,
              borderRadius: backgroundRadius 
            }}
            className="w-full h-full relative overflow-hidden origin-bottom"
          >
            <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none" />
            <Image 
              src="/concept1-hero.png" 
              alt="Leos Bergwelt Extrerior" 
              fill 
              className="object-cover"
              priority
            />
          </motion.div>

          <motion.div 
            style={{ y: titleY, opacity: titleOpacity }}
            className="absolute z-20 flex flex-col items-center pointer-events-none"
          >
            <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tight text-white drop-shadow-2xl font-semibold">
              ELEVATION
            </h1>
            <p className="mt-6 text-lg md:text-xl font-light tracking-[0.2em] uppercase text-white/80">
              Modern Alpine Luxury
            </p>
          </motion.div>

          <motion.div 
            style={{ opacity: titleOpacity }}
            className="absolute bottom-12 z-20 animate-bounce text-white/60"
          >
            <ChevronDown size={32} strokeWidth={1} />
          </motion.div>
        </div>
      </div>

      {/* Content Section 1: Intro */}
      <section className="relative z-30 bg-[#1A1E24] pt-24 pb-48 px-8 md:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5 md:col-start-2">
            <h2 className="font-serif text-4xl md:text-6xl text-[#F8F9FA] leading-tight">
              Sheltered comfort in a wild environment.
            </h2>
            <p className="mt-8 text-lg text-white/60 leading-relaxed font-light">
              Experience the perfect juxtaposition of sharp, modern architecture against the sweeping, raw contours of the Allgäu Alps.
            </p>
            <button className="mt-12 border-b border-[#8A5A44] pb-2 text-[#8A5A44] uppercase tracking-widest text-sm font-medium hover:text-white transition-colors duration-500">
              Discover the Architecture
            </button>
          </div>
          <div className="md:col-span-5">
            <div className="aspect-[4/5] bg-[#2C3A32] relative rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out cursor-none">
              {/* Note: This would normally be a real interior shot */}
               <Image 
                src="/concept1-hero.png" 
                alt="Detail" 
                fill 
                className="object-cover object-left"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Content Section 2: Full Width Parallax text */}
      <section className="py-48 px-8 overflow-hidden bg-[#111317]">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <h3 className="font-serif text-5xl md:text-8xl text-white/10 uppercase tracking-tighter whitespace-nowrap overflow-hidden">
             EXCLUSIVITY BEYOND THE CLOUDS
          </h3>
        </motion.div>
      </section>

      {/* Booking Drawer Fake */}
      <div className="fixed bottom-8 right-8 z-50">
        <button className="bg-[#8A5A44] hover:bg-[#a67158] text-white px-8 py-4 rounded-full font-medium tracking-widest uppercase text-xs shadow-2xl transition-transform hover:scale-105 backdrop-blur-md">
          Reserve
        </button>
      </div>

    </div>
  );
}
