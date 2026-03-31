'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import ProductModal from './ProductModal';

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  className: string;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Kemeja Linen Oversized',
    price: 'Rp 350.000',
    image: '/images/product-1.png',
    className: 'col-span-2 row-span-2 h-[600px]',
  },
  {
    id: 2,
    name: 'Tas Tote Kanvas',
    price: 'Rp 150.000',
    image: '/images/product-2.png',
    className: 'col-span-1 row-span-1 h-[300px]',
  },
  {
    id: 3,
    name: 'Topi Corduroy',
    price: 'Rp 120.000',
    image: '/images/product-3.png',
    className: 'col-span-1 row-span-1 h-[280px]',
  },
  {
    id: 4,
    name: 'Scarf Artisan',
    price: 'Rp 90.000',
    image: '/images/product-4.png',
    className: 'col-span-1 row-span-1 h-[300px]',
  },
];

export default function ProductGrid() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section className="px-6 md:px-12 py-32 bg-[#F9F8F6]">
      <div className="flex justify-between items-baseline border-b border-zinc-200 pb-6 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <h2 className="text-4xl md:text-6xl font-serif">Koleksi Musim Ini</h2>
        <span className="text-zinc-500 font-sans text-sm tracking-[0.3em] uppercase italic">VOL. 2024</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {PRODUCTS.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`group relative cursor-pointer ${product.className}`}
            onClick={() => setSelectedProduct(product)}
          >
            <div className="relative w-full h-full overflow-hidden border border-zinc-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="bg-white text-black px-10 py-4 uppercase tracking-[0.4em] text-[10px] font-bold shadow-2xl">
                  Detail Produk
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-between items-start pt-2">
              <div className="space-y-1">
                <h3 className="text-2xl font-serif tracking-tight">{product.name}</h3>
                <p className="text-zinc-400 font-light text-sm font-sans tracking-wide uppercase italic">{product.price}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </section>
  );
}
