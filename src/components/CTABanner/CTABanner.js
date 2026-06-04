

"use client";
import Image from "next/image";

export default function CTABanner() {
  return (
    // Outer section remains ice-blue/lavender (bg-[#f4f7fe]) with pt-0
    // Responsive side padding: px-4 on mobile, px-16 on desktop
    <section className="bg-[#f4f7fe] text-black pt-0 pb-12 md:pb-16 px-4 md:px-16 flex flex-col items-center">
      
      {/* Main CTA Card - Sharp rectangular layout (No rounded corners) */}
      {/* Base background color is #e8ecfb */}
      <div className="w-full max-w-5xl bg-[#e8ecfb] flex flex-col md:flex-row items-stretch justify-between relative overflow-hidden min-h-[350px] shadow-sm">
        
        {/* Dual-Tone Background Wave (Positioned only at the top and left of the container) */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <svg viewBox="0 0 800 400" preserveAspectRatio="none" className="w-full h-full text-[#d9e1f7] fill-current">
            {/* Smooth curve covering only the top and left portion of the background */}
            <path d="M0,0 L600,0 C400,40 150,200 0,260 Z" />
          </svg>
        </div>

        {/* Left Column: Text and Button Content (Left-aligned: items-start, text-left) */}
        {/* Padding is adjusted to p-6 on mobile for better responsive layout spacing */}
        <div className="w-full md:w-[60%] p-6 md:p-12 flex flex-col items-start justify-center text-left z-10">
          
          {/* Small Top Heading - Explicitly left-aligned */}
          <span className="text-gray-600 text-xs md:text-sm font-medium mb-3 text-left">
            Start using crypto-powered virtual cards today.
          </span>
          
          {/* Main Large Heading - Explicitly left-aligned (text-left w-full) */}
          <h2 className="text-2xl md:text-3xl font-bold text-[#0f172a] leading-tight mb-4 text-left w-full">
            Global virtual cards with compliant payments, multi-chain assets and reliable support.
          </h2>
          
          {/* Colored Subtext - Explicitly left-aligned */}
          <p className="text-[#1d3cb3] text-xs md:text-sm font-medium mb-8 leading-relaxed max-w-lg text-left">
            A one-stop virtual card solution for secure, flexible and global payments.
          </p>
          
          {/* Dark Blue Button with sharp corners */}
          <button className="bg-[#1d3cb3] hover:bg-[#153092] text-white font-bold py-2 md:py-2.5 px-6 rounded-none transition-all duration-300 flex items-center gap-2 text-xs md:text-sm cursor-pointer">
            Get Your Virtual Card 
            <span className="text-base font-normal">→</span>
          </button>
        </div>

        {/* Right Column: Hand holding Visa Card (Removed the darker background box completely) */}
        <div className="w-full md:w-[40%] flex justify-center md:justify-end items-end relative min-h-[250px] md:min-h-full">
          {/* The hand image aligned directly to the bottom right of the unified background */}
          <div className="relative w-full max-w-[320px] md:max-w-none md:absolute md:bottom-0 md:right-0 flex justify-center md:justify-end items-end z-10">
            <Image 
              src="/images/one-card.png" 
              alt="Hand holding virtual card" 
              width={350} 
              height={300} 
              className="w-auto h-[220px] md:h-[290px] object-contain object-bottom"
            />
          </div>
        </div>

      </div>
    </section>
  );
}