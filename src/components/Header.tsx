'use client';

import { ShoppingBag, Menu } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent border-b border-zinc-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
        <div className="text-2xl md:text-3xl font-serif tracking-[0.3em] font-medium">
          SENANDIKA.
        </div>
        <div className="flex items-center space-x-6">
          <button className="hover:opacity-60 transition-opacity">
            <ShoppingBag size={24} strokeWidth={1.5} />
          </button>
          <button className="hover:opacity-60 transition-opacity">
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
