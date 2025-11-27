"use client";

import { useState } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus('success');
      setEmail('');
    }
  };

  return (
    <footer className="bg-black text-white border-t-4 border-[#CCFF00] pt-20 pb-10">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
                <h2 className="font-display text-5xl text-[#CCFF00] mb-6">JOIN THE CULT</h2>
                {status === 'idle' ? (
                    <form onSubmit={handleSubmit} className="flex b-b border-white/30 pb-2">
                        <input 
                            type="email" 
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="YOUR@EMAIL.COM" 
                            className="bg-transparent w-full outline-none text-xl font-mono placeholder-gray-600 text-white" 
                        />
                        <button type="submit" className="text-[#CCFF00] font-bold hover:text-white">SUBMIT</button>
                    </form>
                ) : (
                    <div className="text-xl font-mono text-[#CCFF00] animate-pulse">
                        &gt; WELCOME TO THE RESISTANCE.
                    </div>
                )}
            </div>
            <div>
                <h4 className="font-bold mb-4 text-gray-400">SHOP</h4>
                <ul className="space-y-2 text-sm">
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/collection?category=all">New Arrivals</Link></li>
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/collection?category=boots">Footwear</Link></li>
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/collection?category=accessories">Accessories</Link></li>
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/collection">Sale</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4 text-gray-400">LEGAL</h4>
                <ul className="space-y-2 text-sm">
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/legal#shipping">Shipping</Link></li>
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/legal#returns">Returns</Link></li>
                    <li className="hover:text-[#CCFF00] cursor-pointer"><Link href="/legal#privacy">Privacy</Link></li>
                </ul>
            </div>
        </div>
        <div className="text-center text-[#333] font-display text-[12vw] leading-none select-none pointer-events-none">
            KINETIC
        </div>
    </footer>
  );
}
