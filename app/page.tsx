import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export default function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      <header className="h-[85vh] relative overflow-hidden b-b flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center relative z-10 bg-[#F2F2F2]">
          <div className="absolute top-10 left-10 w-20 h-20 border-l-4 border-t-4 border-[#FF2A2A]"></div>
          
          <h2 className="text-[#FF2A2A] font-bold tracking-[0.5em] mb-4 animate-pulse">NEW COLLECTION 004</h2>
          <h1 className="text-[15vw] md:text-[8vw] leading-[0.8] font-display mb-8">
            WALK<br/>
            <span className="stroke-text hover:text-black transition-colors duration-500 cursor-default">LOUD</span>
          </h1>
          <p className="max-w-md text-lg mb-10 font-medium">
            Engineered specifically for the post-industrial landscape. 
            Brutalist aesthetics meet performance materials.
          </p>
          <div className="flex gap-4">
            <Link 
              href="/collection" 
              className="bg-black text-white px-10 py-4 font-display text-xl uppercase hover:bg-[#CCFF00] hover:text-black b-box transition-all shadow-[8px_8px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 inline-block"
            >
              Shop The Drop
            </Link>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 relative overflow-hidden bg-black group border-l-2 border-black">
          <Image 
            src="https://images.unsplash.com/photo-1607522370275-f14206abe5d3?q=80&w=1200&auto=format&fit=crop" 
            alt="Hero Image"
            fill
            className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 grayscale group-hover:grayscale-0"
          />
          <div className="absolute bottom-0 left-0 p-6 bg-[#CCFF00] text-black font-display text-3xl b-t b-r">
            ACID DROP // $150
          </div>
        </div>
      </header>

      <div className="marquee-track b-b">
        <div className="marquee-content">
          /// FREE SHIPPING WORLDWIDE /// LIFETIME WARRANTY /// NO COMPROMISE DESIGN /// KINETIC FOOTWEAR /// HEAVY METAL SERIES /// 
          /// FREE SHIPPING WORLDWIDE /// LIFETIME WARRANTY /// NO COMPROMISE DESIGN /// KINETIC FOOTWEAR /// HEAVY METAL SERIES ///
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
        <div className="col-span-1 md:col-span-8 p-12 b-r b-b flex items-center bg-white">
          <div>
            <h3 className="font-display text-5xl md:text-7xl mb-6">WE DO NOT DESIGN FOR THE QUIET.</h3>
            <p className="text-xl md:text-2xl leading-relaxed max-w-3xl font-light">
              Every stitch is reinforced. Every sole is weighted. We build footwear that demands attention in a world of noise. <span className="bg-[#CCFF00] text-black px-2 font-bold">This is Kinetic.</span>
            </p>
          </div>
        </div>
        <div className="col-span-1 md:col-span-4 bg-black text-white p-12 b-b flex flex-col justify-between relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/concrete-wall.png')]"></div>
          <h4 className="font-display text-4xl text-[#FF2A2A]">TECH SPECS</h4>
          <ul className="space-y-4 text-lg font-mono mt-8 relative z-10">
            <li className="b-b border-white/20 pb-2 flex justify-between"><span>MATERIAL</span> <span>BALLISTIC NYLON</span></li>
            <li className="b-b border-white/20 pb-2 flex justify-between"><span>SOLE</span> <span>VULCANIZED RUBBER</span></li>
            <li className="b-b border-white/20 pb-2 flex justify-between"><span>ORIGIN</span> <span>TOKYO, JP</span></li>
            <li className="b-b border-white/20 pb-2 flex justify-between"><span>WEIGHT</span> <span>1.2 KG</span></li>
          </ul>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 bg-[#F2F2F2]">
        <div className="flex justify-between items-end mb-10">
          <h3 className="font-display text-5xl">TRENDING NOW</h3>
          <Link href="/collection" className="underline hover:text-[#FF2A2A] font-bold uppercase">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* MANIFESTO TEASER */}
      <section className="relative h-[80vh] flex items-center justify-center bg-black overflow-hidden group">
        <div className="absolute inset-0 opacity-40 transition-opacity duration-700 group-hover:opacity-20">
            <Image 
                src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=2000&auto=format&fit=crop" 
                alt="Manifesto Background" 
                fill 
                className="object-cover grayscale"
            />
        </div>
        <div className="relative z-10 text-center p-6 max-w-4xl">
            <h2 className="text-[#CCFF00] font-display text-6xl md:text-9xl mb-6 mix-blend-difference">CHAOS IS THE NEW ORDER</h2>
            <p className="text-white text-xl md:text-2xl font-mono mb-10 max-w-2xl mx-auto">
                We do not build for the runway. We build for the resistance. Discover the philosophy behind the heavy metal series.
            </p>
            <Link 
                href="/editorial" 
                className="inline-block border-2 border-[#CCFF00] text-[#CCFF00] px-12 py-4 font-display text-2xl uppercase hover:bg-[#CCFF00] hover:text-black transition-all"
            >
                Read Manifesto
            </Link>
        </div>
      </section>

      {/* MATERIALS DEEP DIVE */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[800px]">
        <div className="bg-white p-12 md:p-24 flex flex-col justify-center b-b md:b-b-0 md:b-r order-2 md:order-1">
            <h3 className="font-display text-6xl mb-12">NO COMPROMISE<br/>MATERIALS</h3>
            
            <div className="space-y-12">
                <div>
                    <h4 className="text-2xl font-bold mb-2 uppercase text-[#FF2A2A]">01 // Ballistic Nylon</h4>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Originally developed for military flak jackets. Tear-resistant, water-repellent, and practically indestructible. We use a custom 1680D weave that laughs at concrete.
                    </p>
                </div>
                <div>
                    <h4 className="text-2xl font-bold mb-2 uppercase text-[#FF2A2A]">02 // Vulcanized Rubber</h4>
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Heat-treated to form an unbreakable chemical bond. Our soles don't just glued on; they are fused to the upper. Resistant to oil, acid, and urban decay.
                    </p>
                </div>
            </div>
        </div>
        <div className="relative bg-gray-100 order-1 md:order-2 min-h-[400px]">
             <Image 
                src="https://images.unsplash.com/photo-1534809027769-b00d750a6bac?q=80&w=1200&auto=format&fit=crop"
                alt="Materials Detail"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute top-0 right-0 bg-[#CCFF00] text-black p-4 font-mono text-sm font-bold">
                MATERIAL GRADE: MIL-SPEC
            </div>
        </div>
      </section>

      {/* CULT GRID */}
      <section className="py-20 px-6 bg-black text-white">
         <div className="flex justify-between items-end mb-12 px-6">
            <h3 className="font-display text-5xl md:text-7xl text-white">THE CULT</h3>
            <div className="font-mono text-[#CCFF00] hidden md:block">/// JOIN THE RESISTANCE</div>
         </div>
         
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?q=80&w=500&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=500&auto=format&fit=crop"
            ].map((src, i) => (
                <div key={i} className="relative aspect-square bg-[#111] group overflow-hidden grayscale hover:grayscale-0 transition-all duration-300 cursor-crosshair">
                    <Image src={src} alt="Cult Member" fill className="object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                    <div className="absolute inset-0 bg-[#CCFF00] opacity-0 group-hover:opacity-20 mix-blend-overlay transition-opacity"></div>
                </div>
            ))}
         </div>
      </section>
    </div>
  );
}