"use client";

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import clsx from 'clsx';

export default function CheckoutForm() {
  const { cart, cartTotal, cartTotalItems } = useCart(); // Note: We might want a 'clearCart' function in context later
  const router = useRouter();
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setLoading(false);
    setStep('success');
    // In a real app, we would clear the cart here
  };

  if (cart.length === 0 && step === 'form') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <h1 className="font-display text-4xl mb-4">YOUR STASH IS EMPTY</h1>
        <Link href="/collection" className="bg-[#CCFF00] text-black px-8 py-4 font-bold uppercase b-box hover:bg-black hover:text-[#CCFF00] transition-colors">
          Go to Collection
        </Link>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 animate-in fade-in zoom-in duration-500">
        <CheckCircle className="w-24 h-24 text-[#CCFF00] mb-6" />
        <h1 className="font-display text-6xl mb-4">ORDER CONFIRMED</h1>
        <p className="font-mono text-xl mb-8 max-w-md text-gray-600">
          Your gear is being secured. You will receive a tracking transmission shortly.
        </p>
        <Link href="/" className="bg-black text-white px-10 py-4 font-bold uppercase b-box hover:bg-[#CCFF00] hover:text-black transition-colors">
          Return to Base
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">
      {/* Order Summary (Mobile: Top, Desktop: Right) */}
      <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 bg-[#F2F2F2] p-8 lg:p-16 border-b-2 lg:border-b-0 lg:border-l-2 border-black h-full">
        <h2 className="font-display text-3xl mb-8">ORDER SUMMARY</h2>
        <div className="space-y-6 mb-8">
          {cart.map((item, idx) => (
            <div key={idx} className="flex gap-4">
              <div className="relative w-20 h-20 bg-white border-2 border-black shrink-0">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-display text-lg">{item.name}</h3>
                <p className="text-sm font-mono text-gray-600">SIZE: {item.size}</p>
                <p className="font-bold">${item.price}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t-2 border-black pt-6 space-y-2 font-mono">
          <div className="flex justify-between">
            <span>SUBTOTAL</span>
            <span>${cartTotal}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>SHIPPING</span>
            <span>FREE</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-4 border-t-2 border-black/20 mt-4">
            <span>TOTAL</span>
            <span>${cartTotal}</span>
          </div>
        </div>
      </div>

      {/* Checkout Form */}
      <div className="lg:col-span-7 lg:row-start-1 p-8 lg:p-16 bg-white">
        <Link href="/" className="inline-flex items-center gap-2 font-bold hover:text-[#FF2A2A] mb-10">
          <ArrowLeft className="w-4 h-4" /> BACK TO SHOP
        </Link>
        
        <h1 className="font-display text-5xl mb-10">SECURE CHECKOUT</h1>
        
        <form onSubmit={handleSubmit} className="space-y-8 max-w-xl">
          <section>
            <h3 className="font-display text-xl mb-4 bg-black text-white inline-block px-2">CONTACT</h3>
            <div className="space-y-4">
              <input required type="email" placeholder="EMAIL ADDRESS" className="w-full p-4 bg-[#F2F2F2] border-2 border-black focus:border-[#CCFF00] outline-none font-mono placeholder-gray-500 transition-colors" />
            </div>
          </section>

          <section>
            <h3 className="font-display text-xl mb-4 bg-black text-white inline-block px-2">SHIPPING</h3>
            <div className="grid grid-cols-2 gap-4">
              <input required type="text" placeholder="FIRST NAME" className="col-span-2 md:col-span-1 w-full p-4 bg-[#F2F2F2] border-2 border-black focus:border-[#CCFF00] outline-none font-mono placeholder-gray-500" />
              <input required type="text" placeholder="LAST NAME" className="col-span-2 md:col-span-1 w-full p-4 bg-[#F2F2F2] border-2 border-black focus:border-[#CCFF00] outline-none font-mono placeholder-gray-500" />
              <input required type="text" placeholder="ADDRESS" className="col-span-2 w-full p-4 bg-[#F2F2F2] border-2 border-black focus:border-[#CCFF00] outline-none font-mono placeholder-gray-500" />
              <input required type="text" placeholder="CITY" className="col-span-2 md:col-span-1 w-full p-4 bg-[#F2F2F2] border-2 border-black focus:border-[#CCFF00] outline-none font-mono placeholder-gray-500" />
              <input required type="text" placeholder="POSTAL CODE" className="col-span-2 md:col-span-1 w-full p-4 bg-[#F2F2F2] border-2 border-black focus:border-[#CCFF00] outline-none font-mono placeholder-gray-500" />
            </div>
          </section>

          <section>
            <h3 className="font-display text-xl mb-4 bg-black text-white inline-block px-2">PAYMENT</h3>
            <div className="p-6 border-2 border-black bg-[#F2F2F2] text-gray-500 font-mono text-sm">
              <p>PAYMENT GATEWAY IS IN TEST MODE.</p>
              <p>NO ACTUAL CHARGE WILL BE APPLIED.</p>
            </div>
          </section>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#CCFF00] text-black py-6 font-display text-2xl uppercase border-2 border-black hover:bg-black hover:text-[#CCFF00] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {loading ? (
               <span className="animate-pulse">PROCESSING...</span>
            ) : (
               <span>PAY ${cartTotal}</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
