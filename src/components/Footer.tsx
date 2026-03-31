'use client';

import { Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="bg-black text-[#F9F8F6] py-24 px-6 md:px-12 text-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 1.1 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-4xl mx-auto space-y-12"
      >
        <h1 className="text-6xl md:text-9xl font-serif tracking-[0.5em] opacity-80 select-none">
          SENANDIKA
        </h1>
        
        <div className="flex flex-col items-center space-y-6">
          <p className="text-zinc-500 font-sans uppercase tracking-[0.3em] text-xs">
            © 2024 Senandika Studio. All Rights Reserved.
          </p>
          
          <a 
            href="https://instagram.com" 
            target="_blank" 
            className="group flex items-center space-x-3 text-zinc-300 hover:text-white transition-colors"
          >
            <Instagram size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-sans text-sm tracking-widest uppercase">@senandika.studio</span>
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
