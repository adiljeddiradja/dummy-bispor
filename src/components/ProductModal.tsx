'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  const waMessage = `Halo Senandika, saya tertarik membeli ${product.name} seharga ${product.price}. Apakah produk ini tersedia?`;
  const waLink = `https://wa.me/628123456789?text=${encodeURIComponent(waMessage)}`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="bg-[#F9F8F6] w-full max-w-5xl h-full max-h-[800px] overflow-hidden grid grid-cols-1 md:grid-cols-2 relative shadow-2xl border border-zinc-200"
          onClick={(e) => e.stopPropagation()}
        >
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 z-10 p-2 bg-black text-white hover:bg-zinc-800 transition-colors"
          >
            <X size={20} />
          </button>

          <div className="relative h-[400px] md:h-full bg-zinc-100 overflow-hidden grayscale contrast-110">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>

          <div className="p-8 md:p-16 flex flex-col justify-center space-y-8 overflow-y-auto">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-[0.4em] text-zinc-400 font-sans">Koleksi Artisan</span>
              <h2 className="text-4xl md:text-5xl font-serif">{product.name}</h2>
              <p className="text-2xl font-sans font-light text-zinc-600">{product.price}</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-widest font-semibold font-sans">Deskripsi</h4>
                <p className="text-zinc-500 font-light leading-relaxed font-sans text-sm">
                  Dibuat dari bahan organik pilihan yang memberikan sirkulasi udara maksimal. Potongan minimalis yang dirancang untuk kenyamanan sepanjang hari dengan daya tahan tinggi.
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-widest font-semibold font-sans">Detail & Material</h4>
                <ul className="text-zinc-500 font-light text-sm space-y-1 font-sans">
                  <li>• Material: 100% Linen / Premium Canvas</li>
                  <li>• Gender: Unisex / Oversized Fit</li>
                  <li>• Care: Cold wash only</li>
                </ul>
              </div>
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center space-x-3 bg-black text-white py-5 px-8 uppercase tracking-[0.3em] text-xs font-semibold hover:bg-zinc-800 transition-all group"
            >
              <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
              <span>Pesan Sekarang</span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
