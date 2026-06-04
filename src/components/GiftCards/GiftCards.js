

"use client";
import Image from "next/image";

export default function GiftCards() {
  return (
    // Changed bg-white to bg-[#060b27] (matching the dark card image background)
    // Changed text-black to text-white for maximum contrast and readability
    <section className="w-full bg-[#060b27] text-white py-8 md:py-10 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
      
      {/* Left Column: Responsive Text Content and Button */}
      <div className="w-full md:w-[45%] flex flex-col items-start text-left z-10">
        {/* Adjusted text color to text-white */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal text-white mb-3 leading-tight">
          Buy Gift Cards with Crypto
        </h2>
        
        {/* Adjusted text colors to match the dark background theme */}
        <p className="text-gray-400 text-sm md:text-[15px] leading-relaxed mb-6 max-w-lg font-normal">
          At <span className="font-semibold text-white">CasherCard.com</span> you can buy mobile top-ups or gift cards with Bitcoin or other cryptocurrencies. More than 5000 brands available in over 185 countries. Easy, fast and secure payment with over 200 different cryptocurrencies, Mastercard, Visa and other payment methods.
        </p>
        
        {/* Responsive button remains yellow */}
        <button className="bg-[#f5c300] hover:bg-[#e0b200] text-black font-medium py-2.5 px-6 rounded-full transition-all duration-300 shadow-md hover:shadow-lg text-xs md:text-sm cursor-pointer">
          Browse 5,000+ brands
        </button>
      </div>

      {/* Right Column: Gift Cards Image */}
      <div className="w-full md:w-[55%] flex justify-center md:justify-end items-center z-10">
        <div className="relative w-full max-w-[550px] md:max-w-none flex justify-center md:justify-end">
          <Image 
            src="/images/both.png" 
            alt="Gift Cards" 
            width={550} 
            height={350} 
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

    </section>
  );
}