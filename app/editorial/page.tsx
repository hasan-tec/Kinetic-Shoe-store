import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'Editorial // KINETIC',
  description: 'The philosophy behind the heavy metal series.',
};

export default function EditorialPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="relative h-[70vh] w-full overflow-hidden flex items-center justify-center bg-black">
         <div className="absolute inset-0 opacity-60">
            <Image 
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=2000&auto=format&fit=crop" 
                alt="Editorial Hero" 
                fill 
                className="object-cover grayscale"
            />
         </div>
         <div className="relative z-10 text-center p-6">
             <h1 className="text-[#CCFF00] font-display text-[12vw] leading-[0.8] mix-blend-difference">
                 CONCRETE<br/>JUNGLE
             </h1>
         </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 py-24">
          <div className="flex flex-col md:flex-row gap-12 items-start mb-24">
              <div className="w-full md:w-1/3 font-mono text-sm sticky top-24">
                  <p className="mb-4 border-l-2 border-[#FF2A2A] pl-4">
                      AUTHOR: K. VOID<br/>
                      DATE: 2025.11.27<br/>
                      LOCATION: SECTOR 7
                  </p>
                  <p className="text-gray-500 uppercase tracking-widest">
                      Manifesto 004
                  </p>
              </div>
              <div className="w-full md:w-2/3">
                  <h2 className="font-display text-5xl mb-8 leading-none">WE BUILD FOR THE END OF THE WORLD AS YOU KNOW IT.</h2>
                  <p className="text-xl leading-relaxed mb-6">
                      The modern city is not a playground; it is a combat zone. Noise, debris, weather, and chaos. To navigate this, you do not need shoes. You need equipment.
                  </p>
                  <p className="text-xl leading-relaxed mb-6">
                      Kinetic was born from the idea that function should not just follow form—it should crush it. We stripped away the decorative. We abandoned the sleek. We embraced the brutal.
                  </p>
                  <blockquote className="text-3xl font-display border-l-8 border-[#CCFF00] pl-6 my-12 italic">
                      "Silence is a luxury. We do not design for luxury. We design for the noise."
                  </blockquote>
                  <p className="text-xl leading-relaxed">
                      Our sourcing process takes us to the industrial hearts of Tokyo and Berlin. We utilize ballistic nylon originally developed for shrapnel protection. Our rubber is vulcanized to withstand acid rain and asphalt heat.
                  </p>
              </div>
          </div>

          <div className="mb-24 relative h-[600px] w-full group overflow-hidden border-2 border-black">
               <Image 
                    src="https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=1200&auto=format&fit=crop"
                    alt="Factory Floor"
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute bottom-0 left-0 bg-black text-white p-4 font-mono text-xs">
                   FIG 1.2: VULCANIZATION CHAMBER
               </div>
          </div>

          <div className="text-center">
              <h3 className="font-display text-4xl mb-8">READY TO EQUIP?</h3>
              <Link href="/collection" className="inline-block bg-black text-white px-12 py-4 font-display text-2xl uppercase hover:bg-[#FF2A2A] transition-colors border-2 border-black">
                  View The Collection
              </Link>
          </div>
      </div>
    </div>
  );
}
