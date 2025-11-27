"use client";

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useCursor } from '@/context/CursorContext';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { cartTotalItems, toggleCart } = useCart();
  const { setCursorVariant } = useCursor();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const hoverActive = () => setCursorVariant('active');
  const hoverInactive = () => setCursorVariant('default');
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      <nav className="fixed top-0 w-full z-40 bg-[#F2F2F2] b-b h-20 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-8">
          <button onClick={toggleMobileMenu} className="md:hidden hover:text-[#FF2A2A]">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link 
            href="/" 
            className="text-3xl font-bold font-display tracking-tighter cursor-pointer"
            onMouseEnter={hoverActive}
            onMouseLeave={hoverInactive}
          >
            KINETIC<span className="text-[#CCFF00]">.</span>
          </Link>
          <div className="hidden md:flex gap-6 text-sm font-bold uppercase tracking-widest">
            <Link 
              href="/collection" 
              className="hover:text-[#FF2A2A] transition-colors"
              onMouseEnter={hoverActive}
              onMouseLeave={hoverInactive}
            >
              Footwear
            </Link>
            <Link 
              href="/editorial" 
              className="hover:text-[#FF2A2A] transition-colors"
              onMouseEnter={hoverActive}
              onMouseLeave={hoverInactive}
            >
              Editorial
            </Link>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleCart} 
            onMouseEnter={hoverActive} 
            onMouseLeave={hoverInactive} 
            className="relative group"
          >
            <div className="font-display text-xl">CART ({cartTotalItems})</div>
            <div className="h-1 w-0 bg-[#FF2A2A] group-hover:w-full transition-all duration-300"></div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-white pt-24 px-6 md:hidden animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-8 text-4xl font-display uppercase">
            <Link 
              href="/" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b-2 border-black pb-4 hover:text-[#CCFF00] hover:bg-black px-2 transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/collection" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b-2 border-black pb-4 hover:text-[#CCFF00] hover:bg-black px-2 transition-colors"
            >
              Footwear
            </Link>
            <Link 
              href="/editorial" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="border-b-2 border-black pb-4 hover:text-[#CCFF00] hover:bg-black px-2 transition-colors"
            >
              Editorial
            </Link>
          </div>
          <div className="absolute bottom-10 left-6 text-sm font-mono text-gray-500">
             KINETIC MOBILE NAV // V.1.0
          </div>
        </div>
      )}
    </>
  );
}
