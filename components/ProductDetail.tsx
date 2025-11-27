"use client";

import { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Plus, Truck, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import clsx from 'clsx';
import SizeGuideModal from './ui/SizeGuideModal';

export default function ProductDetail({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [currentSize, setCurrentSize] = useState(9);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
        <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
        
        <Link href="/collection" className="fixed top-24 left-6 z-30 flex items-center gap-2 font-bold hover:text-[#FF2A2A]">
            <ArrowLeft /> BACK
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 min-h-screen">
            <div className="bg-[#F2F2F2] b-b md:b-b-0 md:b-r flex items-center justify-center p-10 relative">
                <div className="absolute inset-0 text-[20vw] font-display text-white font-bold opacity-50 flex items-center justify-center overflow-hidden leading-none select-none">
                    {product.name.split(' ')[0]}
                </div>
                <div className="relative w-full max-w-[600px] aspect-square z-10 hover:scale-105 transition-transform cursor-zoom-in">
                    <Image 
                        src={product.image} 
                        alt={product.name}
                        fill
                        className="object-contain drop-shadow-2xl"
                    />
                </div>
            </div>

            <div className="p-8 md:p-16 flex flex-col justify-center">
                <div className="mb-auto">
                    <div className="flex items-center gap-4 mb-4">
                        <span className="bg-black text-white px-3 py-1 text-sm font-bold uppercase">{product.type}</span>
                        {product.new && (
                            <span className="text-[#FF2A2A] font-bold uppercase tracking-wider">New Arrival</span>
                        )}
                    </div>
                    <h1 className="font-display text-6xl md:text-8xl leading-none mb-6">{product.name}</h1>
                    <p className="text-xl text-gray-600 leading-relaxed mb-8 max-w-md">
                        Industrial durability meets streetwear aesthetics. Featuring our signature reinforced sole and weather-resistant upper.
                    </p>
                    <div className="text-4xl font-bold mb-8">${product.price}</div>
                </div>

                <div className="mb-10">
                    <div className="flex justify-between mb-4 font-bold text-sm">
                        <span>SELECT SIZE (US)</span>
                        <button onClick={() => setIsSizeGuideOpen(true)} className="text-gray-400 underline cursor-pointer hover:text-black">SIZE GUIDE</button>
                    </div>
                    <div className="grid grid-cols-4 gap-3">
                        {[7, 8, 9, 10, 11, 12].map((size) => (
                            <button 
                                key={size} 
                                onClick={() => setCurrentSize(size)}
                                className={clsx(
                                    "py-3 b-box font-bold text-lg transition-colors",
                                    currentSize === size ? 'bg-[#CCFF00] text-black border-black' : 'bg-white hover:bg-gray-100'
                                )}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                <button 
                    onClick={() => addToCart(product, currentSize)} 
                    className="w-full bg-black text-white py-6 font-display text-3xl uppercase b-box hover:bg-[#FF2A2A] hover:border-[#FF2A2A] transition-colors mb-4 flex items-center justify-center gap-4"
                >
                    <span>Add To Cart</span>
                    <Plus className="w-8 h-8" />
                </button>
                
                <div className="grid grid-cols-2 gap-4 text-xs font-mono text-gray-500">
                    <div className="flex items-center gap-2"><Truck className="w-4 h-4" /> FREE SHIPPING</div>
                    <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> 5 YEAR WARRANTY</div>
                </div>
            </div>
        </div>
    </div>
  );
}