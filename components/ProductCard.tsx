"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { useCursor } from '@/context/CursorContext';

export default function ProductCard({ product }: { product: Product }) {
  const { setCursorVariant } = useCursor();
  
  return (
    <Link 
      href={`/product/${product.id}`} 
      className="group cursor-pointer block"
      onMouseEnter={() => setCursorVariant('buy')}
      onMouseLeave={() => setCursorVariant('default')}
    >
        <div className="relative h-[400px] bg-white b-box overflow-hidden mb-4">
            <div className="absolute top-4 right-4 z-10">
                {product.new && (
                    <span className="bg-[#CCFF00] text-black text-xs font-bold px-2 py-1 b-box">NEW</span>
                )}
            </div>
            <div className="relative w-full h-full">
              <Image 
                  src={product.image} 
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110 group-hover:grayscale"
              />
            </div>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
        </div>
        <div className="flex justify-between items-start">
            <div>
                <h4 className="font-display text-2xl group-hover:text-[#FF2A2A] transition-colors">{product.name}</h4>
                <p className="text-sm text-gray-500 uppercase">{product.type}</p>
            </div>
            <span className="font-bold text-xl">${product.price}</span>
        </div>
    </Link>
  );
}
