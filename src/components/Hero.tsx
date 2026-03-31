'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yImage = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full pt-32 pb-24 px-6 md:px-12 overflow-hidden">
      <div className="relative w-full h-[85vh] overflow-hidden grayscale contrast-125 brightness-90">
        <motion.div style={{ y: yImage }} className="absolute inset-0 scale-110">
          <Image
            src="/images/hero.png"
            alt="Editorial Fashion"
            fill
            className="object-cover"
            priority
          />
        </motion.div>
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          <motion.h1 
            style={{ opacity: opacityText }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-white text-6xl md:text-8xl lg:text-9xl font-serif text-center max-w-5xl px-4 leading-[0.9] tracking-tighter"
          >
            Elegansi dalam Kesederhanaan.
          </motion.h1>
        </div>
      </div>
      
      <div className="mt-24 text-center max-w-2xl mx-auto space-y-12">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-zinc-600 text-xl md:text-2xl font-light leading-relaxed font-sans tracking-tight"
        >
          Sebuah narasi tentang pakaian esensial yang dirancang dengan ketelitian, menghadirkan kenyamanan dan keindahan yang tak lekang oleh waktu.
        </motion.p>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-black text-white px-12 py-6 rounded-none uppercase tracking-[0.4em] text-xs font-semibold hover:bg-zinc-800 transition-colors shadow-2xl"
        >
          Lihat Koleksi
        </motion.button>
      </div>
    </section>
  );
}
