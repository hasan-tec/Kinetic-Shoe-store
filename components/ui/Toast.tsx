"use client";
import { useCart } from '@/context/CartContext';
import { CheckCircle } from 'lucide-react';

export default function Toast() {
  const { showToast } = useCart();
  
  if (!showToast) return null;

  return (
    <div className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50 bg-[#CCFF00] b-box px-8 py-4 flex items-center gap-4 shadow-xl animate-bounce">
        <CheckCircle className="text-black" />
        <span className="font-bold text-black uppercase">Added to Cart</span>
    </div>
  );
}
