"use client";

import { useCart } from '@/context/CartContext';
import { ShoppingBag, X } from 'lucide-react';
import Link from 'next/link';
import { useCursor } from '@/context/CursorContext';
import Image from 'next/image';

export default function CartDrawer() {
  const { isCartOpen, toggleCart, cart, removeFromCart, cartTotal } = useCart();
  const { setCursorVariant } = useCursor();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div onClick={toggleCart} className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      
      <div className="relative w-full md:w-[500px] bg-white h-full border-l-4 border-black flex flex-col transform transition-transform duration-300">
        <div className="p-6 b-b flex justify-between items-center bg-black text-white">
          <h2 className="text-3xl font-display">YOUR STASH</h2>
          <button onClick={toggleCart} className="hover:text-[#CCFF00]">
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
              <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
              <p className="font-display text-xl">CART IS EMPTY</p>
              <Link 
                href="/collection" 
                onClick={toggleCart} 
                className="mt-4 b-box px-6 py-2 text-black hover:bg-[#CCFF00] font-bold uppercase"
              >
                Start Shopping
              </Link>
            </div>
          )}

          {cart.map((item, idx) => (
            <div key={idx} className="flex gap-4 b-b pb-4">
              <div className="w-24 h-24 relative b-box bg-gray-100 shrink-0">
                <Image 
                  src={item.image} 
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h4 className="font-display text-lg leading-none">{item.name}</h4>
                  <p className="text-sm text-gray-500">SIZE: {item.size}</p>
                </div>
                <div className="flex justify-between items-end">
                  <span className="font-bold">${item.price}</span>
                  <button 
                    onClick={() => removeFromCart(idx)} 
                    className="text-xs text-[#FF2A2A] underline uppercase font-bold hover:bg-black hover:text-white px-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 bg-[#F2F2F2] b-t">
          <div className="flex justify-between mb-4 font-display text-2xl">
            <span>TOTAL</span>
            <span>${cartTotal}</span>
          </div>
          <Link 
            href="/checkout"
            onClick={toggleCart}
            className="w-full bg-[#CCFF00] text-black b-box py-4 font-display text-2xl hover:bg-black hover:text-[#CCFF00] transition-colors uppercase tracking-wider flex items-center justify-center"
          >
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
