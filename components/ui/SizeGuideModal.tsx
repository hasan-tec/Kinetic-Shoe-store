"use client";

import { X } from 'lucide-react';

export default function SizeGuideModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-2xl border-4 border-[#CCFF00] p-8 md:p-12 animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-4 right-4 hover:text-[#FF2A2A]">
            <X className="w-8 h-8" />
        </button>
        
        <h2 className="font-display text-4xl mb-8 text-center">SIZE TRANSMISSION</h2>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-sm border-2 border-black">
                <thead>
                    <tr className="bg-black text-white">
                        <th className="p-4 border-r border-white/20">US</th>
                        <th className="p-4 border-r border-white/20">UK</th>
                        <th className="p-4 border-r border-white/20">EU</th>
                        <th className="p-4">CM</th>
                    </tr>
                </thead>
                <tbody className="divide-y-2 divide-black">
                    {[
                        { us: 7, uk: 6, eu: 40, cm: 25 },
                        { us: 8, uk: 7, eu: 41, cm: 26 },
                        { us: 9, uk: 8, eu: 42, cm: 27 },
                        { us: 10, uk: 9, eu: 43, cm: 28 },
                        { us: 11, uk: 10, eu: 44, cm: 29 },
                        { us: 12, uk: 11, eu: 45, cm: 30 },
                    ].map((row) => (
                        <tr key={row.us} className="hover:bg-[#F2F2F2]">
                            <td className="p-4 border-r-2 border-black font-bold">{row.us}</td>
                            <td className="p-4 border-r-2 border-black">{row.uk}</td>
                            <td className="p-4 border-r-2 border-black">{row.eu}</td>
                            <td className="p-4">{row.cm}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        <div className="mt-6 text-xs font-mono text-gray-500 text-center">
            * FITS TRUE TO SIZE. IF BETWEEN SIZES, SIZE UP FOR COMBAT BOOTS.
        </div>
      </div>
    </div>
  );
}
