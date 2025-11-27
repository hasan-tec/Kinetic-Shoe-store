"use client";

import { useState, useEffect } from 'react';
import { products } from '@/data/products';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useCursor } from '@/context/CursorContext';
import { useSearchParams } from 'next/navigation';
import clsx from 'clsx';

export default function CollectionGrid() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get('category') || 'all';
  const [filter, setFilter] = useState(initialFilter);
  const { setCursorVariant } = useCursor();

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setFilter(category);
    }
  }, [searchParams]);

  const filteredProducts = products.filter(p => filter === 'all' || p.type === filter);

  return (
    <div className="min-h-screen">
        <div className="bg-black text-white py-12 px-6 b-b">
            <h1 className="font-display text-6xl md:text-8xl text-center text-[#CCFF00]">ARCHIVE</h1>
        </div>
        
        <div className="bg-white b-b sticky top-20 z-30 grid grid-cols-2 md:grid-cols-4 text-center font-bold uppercase text-sm">
            {['all', 'boots', 'sneakers', 'accessories'].map((f) => (
                <button 
                    key={f}
                    onClick={() => setFilter(f)} 
                    className={clsx(
                        "py-4 b-r hover:bg-[#CCFF00] hover:text-black transition-colors",
                        filter === f ? 'bg-black text-white' : ''
                    )}
                >
                    {f === 'accessories' ? 'Gear' : f}
                </button>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-white">
            {filteredProducts.map(product => (
                <Link 
                    href={`/product/${product.id}`} 
                    key={product.id} 
                    className="group b-r b-b relative aspect-[4/5] p-8 flex flex-col justify-between cursor-pointer overflow-hidden"
                    onMouseEnter={() => setCursorVariant('buy')}
                    onMouseLeave={() => setCursorVariant('default')}
                >
                    
                    <div className="flex justify-between items-start z-10">
                        <span className="font-mono text-xs">00{product.id}</span>
                        <ArrowUpRight className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative w-[80%] h-[60%]">
                            <Image 
                                src={product.image} 
                                alt={product.name}
                                fill
                                className="object-contain drop-shadow-2xl group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300"
                            />
                        </div>
                    </div>

                    <div className="z-10">
                        <h3 className="font-display text-3xl bg-white inline-block px-1">{product.name}</h3>
                        <div className="flex justify-between items-end mt-2">
                            <span className="text-sm uppercase bg-[#CCFF00] px-2 font-bold">{product.type}</span>
                            <span className="font-bold text-xl">${product.price}</span>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    </div>
  );
}
