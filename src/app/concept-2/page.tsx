"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Concept2Page() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Deep Parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const foregroundY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const blurValue = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(10px)"]);
  
  const textOpacity = useTransform(scrollYProgress, [0, 0.2, 0.4], [1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-50%"]);

  return (
    <div className="bg-[#DFE2E5] text-[#2A2B2A] min-h-screen font-serif selection:bg-[#4B5C51] selection:text-white">
      {/* Absolute Header */}
      <header className="fixed top-0 w-full z-50 p-6 md:p-12 flex justify-between mix-blend-color-burn">
        <Link href="/" className="italic text-sm tracking-widest hover:opacity-50 transition-opacity">
          Return
        </Link>
        <div className="uppercase tracking-[0.3em] text-xs">Leos Bergwelt</div>
      </header>

      {/* Hero Section */}
      <main ref={containerRef} className="relative h-[150vh] bg-[#DFE2E5]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-end p-8 md:p-24">
          
          <motion.div 
            style={{ y: backgroundY, filter: blurValue }}
            className="absolute inset-0 z-0 origin-center scale-105"
          >
            <Image 
              src="/concept2-hero.png" 
              alt="Misty Mountains" 
              fill 
              className="object-cover opacity-90"
              priority
            />
            {/* Fog gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#DFE2E5] via-transparent to-transparent opacity-80" />
          </motion.div>

          <motion.div 
            style={{ opacity: textOpacity, y: textY }}
            className="relative z-10 max-w-4xl"
          >
            <h1 className="text-5xl md:text-8xl lg:text-9xl font-light tracking-tight leading-[0.9]">
              Breathe <br/><i className="text-[#4B5C51]">Alpine</i> Air.
            </h1>
            <p className="mt-8 text-xl font-sans font-light tracking-wide max-w-lg text-[#2A2B2A]/80">
              Immerse yourself in deeply atmospheric surroundings. Lower your heart rate. Connect with the raw beauty of the Oberallgäu.
            </p>
          </motion.div>
        </div>
      </main>

      {/* Content Flow */}
      <section className="relative z-20 -mt-32 pb-48 px-8 md:px-24">
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-xl mx-auto text-center"
        >
          <div className="w-px h-32 bg-[#4B5C51]/30 mx-auto mb-12" />
          <h2 className="text-3xl md:text-5xl font-light leading-snug">
            A sanctuary built for slow living and emotional connection.
          </h2>
        </motion.div>

        <div className="mt-48 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <motion.div 
            style={{ y: foregroundY }}
            className="aspect-[3/4] relative rounded-t-full overflow-hidden"
          >
            <Image 
              src="/concept2-hero.png" 
              alt="Nature Detail" 
              fill 
              className="object-cover object-right"
            />
          </motion.div>
          
          <div className="space-y-12">
            <h3 className="text-4xl italic text-[#4B5C51]">Curated Silence</h3>
            <p className="font-sans text-lg font-light leading-loose text-gray-600">
              Every room is a frame to the outside. There are no hard lines dividing you from the forest. It is a seamless blend of human comfort and the wild, untamed nature of the Alps.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
