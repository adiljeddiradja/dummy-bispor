'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 min-h-[600px] border-t border-zinc-200">
      <div className="p-12 md:p-24 flex flex-col justify-center space-y-8 bg-[#F9F8F6]">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-xs uppercase tracking-[0.4em] text-zinc-400 font-sans"
        >
          Cerita Kami
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-serif leading-tight"
        >
          Keindahan dalam <br /> Detail yang Tersembunyi.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-zinc-600 font-light leading-relaxed max-w-md font-sans"
        >
          Senandika Studio lahir dari apresiasi mendalam terhadap tekstur alami dan siluet yang jujur. Setiap potong pakaian kami adalah hasil kolaborasi antara desainer dan perajin lokal, menggunakan bahan-bahan pilihan yang bernapas dan bertahan lama. 
          <br /><br />
          Kami percaya bahwa fashion seharusnya tidak hanya sekadar tren, melainkan cerminan dari ketenangan dan kemandirian jiwa.
        </motion.p>
      </div>
      
      <div className="relative h-[400px] md:h-auto overflow-hidden grayscale contrast-125">
        <Image
          src="/images/process.png"
          alt="Artisan Process"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}
