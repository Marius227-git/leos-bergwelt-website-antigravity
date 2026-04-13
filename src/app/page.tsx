"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Scroll setups
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Hero Parallax (Standard, non-blocking)
  const heroBackgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroTextY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="bg-[#DFE2E5] text-[#2A2B2A] min-h-screen font-sans selection:bg-[#4B5C51] selection:text-white pb-32">
      
      <Header />

      {/* Hero Section (Standard Flow with internal parallax) */}
      <main ref={containerRef} className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-[#1A1E24]">
        {/* Soft Parallax Background */}
        <motion.div 
          style={{ y: heroBackgroundY }}
          className="absolute inset-0 z-0 scale-105 origin-top"
        >
          <Image 
            src="/images/hero/Oberstdorf_Allgäu_Oberallgäu_Ortsteile_Sommer_Wandern.webp" 
            alt="Oberstdorf Sommer Wandern" 
            fill 
            className="object-cover"
            priority
          />
          {/* Subtle overlay for text readability without being too dark */}
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </motion.div>

        {/* Hero Typography */}
        <motion.div 
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 w-full px-6 md:px-24 flex flex-col justify-end h-full pb-24"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl md:text-8xl lg:text-[9rem] text-white font-normal tracking-tighter leading-[0.9]"
          >
            Moderne <br/>
            <i className="text-[#DFE2E5]">Urlaubstage</i>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 flex flex-col md:flex-row md:items-end justify-between gap-8 border-white/20 pt-8"
          >
            <p className="text-lg md:text-2xl text-white/90 font-light max-w-lg leading-relaxed">
              Drei liebevoll gestaltete Zimmer, ruhige alpine Atmosphäre und der perfekte Ausgangspunkt für deinen Urlaub im Oberallgäu.
            </p>
          </motion.div>
        </motion.div>
      </main>

      {/* Intro / Rooms Section */}
      <section className="relative z-20 bg-[#DFE2E5] rounded-t-[2.5rem] md:rounded-t-[4rem] px-6 py-24 md:px-24 md:py-40 -mt-16 md:-mt-24 shadow-[0_-10px_40px_rgba(0,0,0,0.15)]">
        
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex flex-col items-center text-center max-w-3xl mx-auto mb-24 md:mb-32"
          >
            <span className="uppercase tracking-[0.3em] text-[#4B5C51] text-xs font-bold mb-6">Unsere Zimmer</span>
          </motion.div>

          {/* Rooms Grid (Consistent Formats) */}
          <div className="space-y-32">
            
            {/* Zimmer: Enzian */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="md:col-span-7 aspect-[4/3] relative rounded-lg overflow-hidden shadow-xl"
              >
                <motion.div className="w-full h-full" whileHover={{ scale: 1.03 }} transition={{ duration: 0.6, ease: "easeOut" }}>
                  <Image 
                    src="/images/room_enzian/leos_bergwelt_ferienwohnung_oberstdorf_tiefenbach_enzian_1.webp" 
                    alt="Zimmer Enzian" 
                    fill 
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:col-span-5 flex flex-col justify-center"
              >
                <h3 className="font-serif text-3xl md:text-5xl text-[#2A2B2A] mb-4">Enzian</h3>
                <p className="text-lg leading-relaxed text-gray-700 font-light mb-8">
                  Preislich am attraktivsten - ohne auf Komfort und Stil zu verzichten
                </p>
                <Link href="/zimmer/enzian" className="w-fit border-b border-[#4B5C51] text-[#4B5C51] pb-1 uppercase tracking-widest text-xs font-bold hover:text-[#2A2B2A] hover:border-[#2A2B2A] transition-colors">
                  Details ansehen
                </Link>
              </motion.div>
            </div>

            {/* Zimmer: Zitronenfalter */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:col-span-5 flex flex-col justify-center order-2 md:order-1"
              >
                <h3 className="font-serif text-3xl md:text-5xl text-[#2A2B2A] mb-4">Zitronenfalter</h3>
                <p className="text-lg leading-relaxed text-gray-700 font-light mb-8">
                  Stilvolles Zimmer mit Zugang zum Balkon und Blick auf die Berge.
                </p>
                <Link href="/zimmer/zitronenfalter" className="w-fit border-b border-[#4B5C51] text-[#4B5C51] pb-1 uppercase tracking-widest text-xs font-bold hover:text-[#2A2B2A] hover:border-[#2A2B2A] transition-colors">
                  Details ansehen
                </Link>
              </motion.div>
              <motion.div 
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true, margin: "-100px" }}
                 transition={{ duration: 0.8 }}
                 className="md:col-span-7 order-1 md:order-2 aspect-[4/3] relative rounded-lg overflow-hidden shadow-xl"
              >
                <motion.div className="w-full h-full" whileHover={{ scale: 1.03 }} transition={{ duration: 0.6, ease: "easeOut" }}>
                  <Image 
                    src="/images/room_zitronenfalter/leos_bergwelt_ferienwohnung_oberstdorf_tiefenbach_zitronenfalter_1.webp" 
                    alt="Zimmer Zitronenfalter" 
                    fill 
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Zimmer: Steinbock */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="md:col-span-7 aspect-[4/3] relative rounded-lg overflow-hidden shadow-xl"
              >
                <motion.div className="w-full h-full" whileHover={{ scale: 1.03 }} transition={{ duration: 0.6, ease: "easeOut" }}>
                  <Image 
                    src="/images/room_steinbock/leos_bergwelt_ferienwohnung_oberstdorf_tiefenbach_steinbock_2.webp" 
                    alt="Zimmer Steinbock" 
                    fill 
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="md:col-span-5 flex flex-col justify-center"
              >
                <h3 className="font-serif text-3xl md:text-5xl text-[#2A2B2A] mb-4">Steinbock</h3>
                <p className="text-lg leading-relaxed text-gray-700 font-light mb-8">
                  Gemütliches Zimmer mit Balkonzugang und schönem Bergblick.
                </p>
                <Link href="/zimmer/steinbock" className="w-fit border-b border-[#4B5C51] text-[#4B5C51] pb-1 uppercase tracking-widest text-xs font-bold hover:text-[#2A2B2A] hover:border-[#2A2B2A] transition-colors">
                  Details ansehen
                </Link>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Region Section */}
      <section className="bg-[#4B5C51] text-[#DFE2E5] py-24 md:py-32 px-6 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="font-serif text-4xl md:text-6xl font-light mb-6"
            >
              Urlaub im Oberallgäu
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg font-light leading-relaxed max-w-2xl text-white/80"
            >
              Wandern, Skifahren, Natur erleben und gleichzeitig modern und entspannt wohnen – genau dafür ist Leos Bergwelt gedacht.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden rounded-lg mb-6 shadow-md">
                <Image 
                  src="/images/allgaeu_erleben/Breitachklamm_Tiefenbach_Weidach_Preise_Unterkunft_Ferienwohnung.webp" 
                  alt="Wandern" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="font-serif text-2xl mb-2">Wandern</h4>
              <p className="font-light text-sm text-white/70">Allgäuer Höhenwege & Breitachklamm</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden rounded-lg mb-6 shadow-md">
                <Image 
                  src="/images/allgaeu_erleben/Skifahren_Oberstdorf_Kleinwalsertal_Fellhorn_Ifen.webp" 
                  alt="Skifahren" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <h4 className="font-serif text-2xl mb-2">Skifahren</h4>
              <p className="font-light text-sm text-white/70">Fellhorn, Ifen, Söllereck & Nebelhorn</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden rounded-lg mb-6 bg-[#2A2B2A] flex items-center justify-center p-8 text-center text-white/80 shadow-md">
                <span className="font-serif text-xl border-b border-[#C2B29D] pb-2">Entspannung im Detail</span>
              </div>
              <h4 className="font-serif text-2xl mb-2">Entspannen</h4>
              <p className="font-light text-sm text-white/70">Gemütliches Zimmer nahe der Breitach</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Booking CTA & Footer */}
      <footer id="buchung" className="bg-[#DFE2E5] text-[#2A2B2A] pt-32 px-6 md:px-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center border-b border-black/10 pb-24 mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Verfügbarkeit prüfen</h2>
          <p className="text-lg font-light text-black/60 mb-10">
            Sichere dir deinen Platz in den Bergen. Wir freuen uns auf dich!
          </p>
          <a href="mailto:info@leos-bergwelt.de" className="inline-block bg-[#4B5C51] hover:bg-[#3d4b42] text-white px-10 py-4 rounded-[4px] uppercase tracking-widest text-xs font-semibold transition-colors shadow-lg">
            Jetzt buchen
          </a>
        </motion.div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8 pb-12">
          <div>
            <div className="font-serif font-semibold tracking-wider text-xl mb-2">Leos Bergwelt</div>
            <p className="text-sm text-black/50 font-light">
              Entspannte Urlaubstage in den Bergen um Oberstdorf. <br/>
              Im Weidach 22, 87561 Oberstdorf-Tiefenbach
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-6 text-sm font-medium text-[#4B5C51]">
            <a href="mailto:info@leos-bergwelt.de" className="hover:text-black transition-colors">info@leos-bergwelt.de</a>
            <Link href="/impressum" className="hover:text-black transition-colors">Impressum</Link>
            <Link href="/datenschutz" className="hover:text-black transition-colors">Datenschutz</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
