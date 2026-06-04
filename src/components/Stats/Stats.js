

"use client";
import { SiFacebook } from "react-icons/si";
import { FaCcDinersClub, FaAmazon, FaTwitter } from "react-icons/fa"; // Imported FaTwitter safely from 'fa'

// Custom scalloped/wavy shape badge wrapper to match the exact design
const ScallopedBadge = ({ children, className = "" }) => {
  return (
    <div className={`relative w-8 h-8 md:w-9 md:h-9 flex items-center justify-center shrink-0 ${className}`}>
      {/* SVG scalloped/wavy circle background */}
      <svg 
        viewBox="0 0 100 100" 
        className="absolute inset-0 w-full h-full text-white fill-current drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)]"
      >
        <path d="M50 5 Q55 8 61 7 Q66 10 71 11 Q75 15 79 17 Q82 22 84 27 Q86 33 87 39 Q87 45 86 51 Q84 57 82 62 Q79 67 75 69 Q71 73 66 74 Q61 77 55 76 Q50 79 45 76 Q39 77 34 74 Q29 73 25 69 Q21 67 18 62 Q16 57 14 51 Q13 45 13 39 Q13 33 14 27 Q16 22 18 17 Q21 15 25 11 Q29 10 34 7 Q39 8 45 5 Z" />
      </svg>
      {/* Inner Icon Content */}
      <div className="relative z-10 flex items-center justify-center w-full h-full p-1">
        {children}
      </div>
    </div>
  );
};

export default function Stats() {
  return (
    <section className="bg-white text-black pt-20 pb-0 px-4 md:px-16 flex flex-col items-center">
      
      {/* Headings */}
      <div className="text-center max-w-2xl mb-10 w-full">
        <h2 className="text-2xl md:text-3xl font-bold text-[#0f172a] mb-3">
          Spend Globally with Virtual Cards
        </h2>
        <p className="text-gray-600 text-xs md:text-sm leading-relaxed px-2 md:px-0">
          Use <span className="font-bold text-[#0f172a]">multi-currency</span> virtual cards to pay globally for <span className="font-bold text-[#0f172a]">ads, subscriptions, and online services.</span>
        </p>
      </div>

      {/* Main Deep Blue Stats Card (No radius/corners) */}
      <div className="w-full max-w-5xl bg-[#1d3cb3] p-8 md:p-12 relative overflow-hidden mb-0">
        
        {/* Decorative wavy patterns */}
        <div className="absolute inset-y-0 left-0 w-1/3 opacity-10 pointer-events-none z-0">
          <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-none stroke-current" strokeWidth="0.5">
            <path d="M0,50 Q25,20 50,50 T100,50" />
            <path d="M0,60 Q25,30 50,60 T100,60" />
            <path d="M0,40 Q25,10 50,40 T100,40" />
          </svg>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 relative z-10 text-center">
          
          {/* Column 1: BINs */}
          <div className="flex flex-col items-center justify-center border-b border-white/10 pb-6 md:pb-0 md:border-b-0 md:border-r">
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-2">15+</h3>
            <span className="text-white/70 text-xs uppercase tracking-wider mb-3">BINs</span>
            
            {/* Overlapping Scalloped Badges */}
            <div className="flex -space-x-2 md:-space-x-3">
              {/* Mastercard */}
              <ScallopedBadge className="z-10">
                <div className="flex items-center justify-center w-5 h-5 relative">
                  <div className="w-3.5 h-3.5 bg-[#eb001b] rounded-full absolute left-0"></div>
                  <div className="w-3.5 h-3.5 bg-[#f79e1b] rounded-full absolute right-0 opacity-80"></div>
                </div>
              </ScallopedBadge>
              {/* Visa */}
              <ScallopedBadge className="z-20">
                <span className="text-[#00579f] font-black italic text-[9px] tracking-tighter">VIS.</span>
              </ScallopedBadge>
              {/* Diners Club */}
              <ScallopedBadge className="z-30">
                <FaCcDinersClub className="text-[#005a9c] text-lg" />
              </ScallopedBadge>
              {/* Ellipsis */}
              <ScallopedBadge className="z-40">
                <span className="text-gray-400 font-bold text-[10px]">...</span>
              </ScallopedBadge>
            </div>
          </div>

          {/* Column 2: Currencies */}
          <div className="flex flex-col items-center justify-center border-b border-white/10 pt-6 pb-6 md:pt-0 md:pb-0 md:border-b-0 md:border-r">
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-2">25+</h3>
            <span className="text-white/70 text-xs uppercase tracking-wider mb-3">Currencies</span>
            
            {/* Overlapping Scalloped Badges */}
            <div className="flex -space-x-2 md:-space-x-3">
              {/* Pound */}
              <ScallopedBadge className="z-10">
                <span className="text-[#7b1fa2] font-bold text-xs font-serif">£</span>
              </ScallopedBadge>
              {/* Euro */}
              <ScallopedBadge className="z-20">
                <span className="text-[#1565c0] font-bold text-xs font-sans">€</span>
              </ScallopedBadge>
              {/* Dollar */}
              <ScallopedBadge className="z-30">
                <span className="text-[#00897b] font-bold text-xs font-sans">$</span>
              </ScallopedBadge>
              {/* Ellipsis */}
              <ScallopedBadge className="z-40">
                <span className="text-gray-400 font-bold text-[10px]">...</span>
              </ScallopedBadge>
            </div>
          </div>

          {/* Column 3: Spending Scenarios */}
          <div className="flex flex-col items-center justify-center pt-6 md:pt-0">
            <h3 className="text-4xl md:text-5xl font-serif text-white mb-2">5000+</h3>
            <span className="text-white/70 text-xs uppercase tracking-wider mb-3">Spending Scenarios</span>
            
            {/* Overlapping Scalloped Badges */}
            <div className="flex -space-x-2 md:-space-x-3">
              {/* Facebook */}
              <ScallopedBadge className="z-10">
                <SiFacebook className="text-[#1877F2] text-sm" />
              </ScallopedBadge>
              {/* Twitter Bird (safely imported from 'fa') */}
              <ScallopedBadge className="z-20">
                <FaTwitter className="text-[#1DA1F2] text-sm" />
              </ScallopedBadge>
              {/* Amazon */}
              <ScallopedBadge className="z-30">
                <FaAmazon className="text-[#FF9900] text-sm" />
              </ScallopedBadge>
              {/* Ellipsis */}
              <ScallopedBadge className="z-40">
                <span className="text-gray-400 font-bold text-[10px]">...</span>
              </ScallopedBadge>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}