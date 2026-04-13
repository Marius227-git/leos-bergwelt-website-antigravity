"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

export default function Concept3Page() {
  return (
    <div className="bg-[#F4F4F0] text-[#121212] min-h-screen font-sans selection:bg-[#BF6953] selection:text-[#F4F4F0]">
      {/* Editorial Header */}
      <header className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between border-b-[0.5px] border-[#121212]/20 mix-blend-multiply bg-[#F4F4F0]/80 backdrop-blur-sm">
        <div className="font-serif italic">The Alpine Curation</div>
        <Link href="/" className="uppercase text-[10px] tracking-[0.2em] font-medium hover:text-[#BF6953] transition-colors">
          Index
        </Link>
      </header>

      {/* Split Hero Section */}
      <main className="h-screen pt-[73px] grid grid-cols-1 md:grid-cols-2">
        {/* Left Side: Editorial Image */}
        <div className="relative h-full w-full overflow-hidden border-r-[0.5px] border-[#121212]/20">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-full relative"
          >
            <Image 
              src="/concept3-hero.png" 
              alt="Editorial Retreat" 
              fill 
              className="object-cover object-center grayscale-[0.2] contrast-125"
              priority
            />
          </motion.div>
        </div>

        {/* Right Side: Bold Typography */}
        <div className="flex flex-col justify-between p-12 md:p-24 relative overflow-hidden">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2 }}
          >
            <h1 className="font-serif text-[4rem] lg:text-[7rem] leading-[0.8] tracking-tighter">
              A <br/> 
              Rude <br/> 
              Awakening <br/>
              <span className="italic text-[#BF6953]">to beauty.</span>
            </h1>
          </motion.div>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 1, delay: 1 }}
             className="max-w-xs"
          >
            <p className="text-sm uppercase tracking-[0.15em] leading-loose font-medium">
              Vol. 01 — The Alps
            </p>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              Curated, artistic, and culturally connected. This is high-fashion for alpine living.
            </p>
          </motion.div>
        </div>
      </main>

      {/* Marquee Divider */}
      <div className="border-b-[0.5px] border-[#121212]/20 py-4 flex overflow-hidden bg-[#121212] text-[#F4F4F0]">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap gap-8"
        >
          {Array(10).fill("A CURATED ESCAPE • ").map((text, i) => (
            <span key={i} className="font-serif italic text-2xl pr-8">{text}</span>
          ))}
        </motion.div>
      </div>

      {/* Structured Grid Section */}
      <section className="py-24 px-8 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 gap-y-24">
          <div className="md:col-span-4 border-t-[0.5px] border-[#121212] pt-6">
            <h3 className="uppercase tracking-[0.1em] text-xs font-semibold mb-8">01. The Approach</h3>
            <p className="font-serif text-2xl leading-normal">
              We stripped away the rustic cliches to reveal the stark, mathematical elegance of nature.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7 overflow-hidden bg-gray-200 aspect-square relative">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full h-full relative"
            >
              <Image 
                src="/concept3-hero.png" 
                alt="Detail" 
                fill 
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
