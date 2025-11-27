import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Legal Protocol // KINETIC',
  description: 'Terms of engagement.',
};

export default function LegalPage() {
  return (
    <div className="min-h-screen bg-[#F2F2F2] text-black p-6 md:p-12 lg:p-24">
      <Link href="/" className="fixed top-6 left-6 z-30 flex items-center gap-2 font-bold hover:text-[#FF2A2A]">
        <ArrowLeft /> RETURN TO BASE
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="font-display text-6xl md:text-8xl mb-12 border-b-4 border-black pb-8">LEGAL PROTOCOL</h1>

        <div className="space-y-24">
          
          {/* SHIPPING */}
          <section id="shipping" className="scroll-mt-32">
            <h2 className="font-display text-4xl mb-6 flex items-center gap-4">
              <span className="bg-black text-[#CCFF00] px-4 py-1">01</span> 
              GLOBAL LOGISTICS
            </h2>
            <div className="font-mono text-lg space-y-4 border-l-2 border-black pl-6">
              <p>
                <strong>DISPATCH TIMING:</strong> ALL ORDERS ARE PROCESSED WITHIN 24 HOURS. WE DO NOT SLEEP.
              </p>
              <p>
                <strong>CARRIERS:</strong> WE UTILIZE MILITARY-GRADE COURIERS FOR SECURE DELIVERY. TRACKING NUMBERS ARE ENCRYPTED AND SENT VIA EMAIL UPON DISPATCH.
              </p>
              <p>
                <strong>ZONES:</strong> WE SHIP WORLDWIDE. EXCLUSIONS APPLY ONLY TO ACTIVE COMBAT ZONES AND SECTOR 9.
              </p>
            </div>
          </section>

          {/* RETURNS */}
          <section id="returns" className="scroll-mt-32">
            <h2 className="font-display text-4xl mb-6 flex items-center gap-4">
              <span className="bg-black text-[#FF2A2A] px-4 py-1 text-white">02</span> 
              RETURNS & EXCHANGE
            </h2>
            <div className="font-mono text-lg space-y-4 border-l-2 border-black pl-6">
              <p>
                <strong>WINDOW:</strong> YOU HAVE 30 DAYS FROM RECEIPT TO INITIATE A RETURN.
              </p>
              <p>
                <strong>CONDITION:</strong> GEAR MUST BE UNWORN, UNWASHED, AND IN ORIGINAL PACKAGING. IF YOU WALKED IN THEM, YOU OWN THEM.
              </p>
              <p>
                <strong>PROCESS:</strong> CONTACT SECTOR-SUPPORT TO GENERATE A RETURN AUTHORIZATION CODE. UNAUTHORIZED PACKAGES WILL BE INCINERATED.
              </p>
            </div>
          </section>

          {/* PRIVACY */}
          <section id="privacy" className="scroll-mt-32">
            <h2 className="font-display text-4xl mb-6 flex items-center gap-4">
              <span className="bg-black text-white px-4 py-1">03</span> 
              DATA SURVEILLANCE
            </h2>
            <div className="font-mono text-lg space-y-4 border-l-2 border-black pl-6">
              <p>
                <strong>COLLECTION:</strong> WE COLLECT ONLY WHAT IS NECESSARY TO FULFILL YOUR MISSION. NAME, COORDINATES, AND COMMS.
              </p>
              <p>
                <strong>SECURITY:</strong> YOUR DATA IS STORED ON AIR-GAPPED SERVERS. WE DO NOT SELL DATA TO CORPORATIONS. WE ARE THE CORPORATION.
              </p>
              <p>
                <strong>COOKIES:</strong> ESSENTIAL ONLY. WE DO NOT TRACK YOUR MOVEMENT OUTSIDE OUR PERIMETER.
              </p>
            </div>
          </section>

        </div>

        <div className="mt-24 pt-12 border-t-4 border-black text-center font-display text-xl">
          END OF FILE // KINETIC WORLDWIDE © 2025
        </div>
      </div>
    </div>
  );
}
