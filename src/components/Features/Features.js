

"use client";
import { FiCreditCard, FiShield, FiLink, FiGlobe, FiFileText, FiWifi, FiUserX } from "react-icons/fi";

export default function Features() {
  return (
    // Section vertical padding: py-12, horizontal: px-4 on mobile, px-16 on desktop
    <section className="bg-white text-black py-12 px-4 md:px-16 flex flex-col items-center">
      
      {/* Section Heading - Responsive Text Size */}
      <div className="text-center max-w-3xl mb-10 w-full">
        <h2 className="text-xl md:text-3xl font-bold text-[#0f172a] mb-3">
          Key Features of CasherCard
        </h2>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl flex flex-col gap-4 md:gap-5">
        
        {/* Row 1: Two Large Cards (1 Column on Mobile, 2 on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full">
          
          {/* Card 1: Instant Card Issuance */}
          <div className="bg-[#f8fafc] border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col items-center text-center justify-center min-h-[200px] md:min-h-[210px] relative overflow-hidden group hover:border-gray-200 transition duration-300">
            {/* Watermark Background Icon */}
            <FiCreditCard className="absolute text-[160px] md:text-[190px] text-gray-200/20 pointer-events-none select-none z-0" />
            
            <div className="relative z-10 flex flex-col items-center">
              <FiCreditCard className="text-[#5c3db3] text-2xl md:text-3xl mb-3" />
              <h3 className="text-sm md:text-base font-bold text-[#0f172a] mb-1.5">Instant Card Issuance</h3>
              <p className="text-gray-500 text-xs max-w-xs leading-relaxed px-2 md:px-0">
                Create a virtual card in seconds, ready for immediate online payment use.
              </p>
            </div>
            {/* Bottom Left Card Badge */}
            <div className="absolute bottom-4 left-4 w-7 h-7 rounded-full border border-blue-100 bg-blue-50/50 flex items-center justify-center text-blue-600">
              <FiCreditCard className="text-[10px]" />
            </div>
          </div>

          {/* Card 2: Real-Time Card Control */}
          <div className="bg-[#f8fafc] border border-gray-100 rounded-3xl p-6 md:p-8 flex flex-col items-center text-center justify-center min-h-[200px] md:min-h-[210px] relative overflow-hidden group hover:border-gray-200 transition duration-300">
            {/* Watermark Background Icon */}
            <FiShield className="absolute text-[160px] md:text-[190px] text-gray-200/20 pointer-events-none select-none z-0" />
            
            <div className="relative z-10 flex flex-col items-center">
              <FiShield className="text-[#3b82f6] text-2xl md:text-3xl mb-3" />
              <h3 className="text-sm md:text-base font-bold text-[#0f172a] mb-1.5 leading-tight px-4 md:px-0">
                Real-Time Card Control with Flexible Limits
              </h3>
            </div>
            {/* Bottom Left Card Badge */}
            <div className="absolute bottom-4 left-4 w-7 h-7 rounded-full border border-blue-100 bg-blue-50/50 flex items-center justify-center text-blue-600">
              <FiCreditCard className="text-[10px]" />
            </div>
          </div>

        </div>

        {/* Row 2: Three Smaller Cards (1 Column on Mobile, 3 on Desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5 w-full">
          
          {/* Card 3: Multi-Chain Support */}
          <div className="bg-[#f8fafc] border border-gray-100 rounded-3xl p-6 flex flex-col items-center text-center justify-center min-h-[180px] md:min-h-[190px] relative overflow-hidden group hover:border-gray-200 transition duration-300">
            {/* Watermark Background Icon */}
            <FiLink className="absolute text-[140px] md:text-[160px] text-gray-200/20 pointer-events-none select-none z-0" />
            
            <div className="relative z-10 flex flex-col items-center">
              <FiLink className="text-[#f97316] text-2xl md:text-3xl mb-3" />
              <h3 className="text-sm md:text-base font-bold text-[#0f172a] leading-tight px-4 md:px-0">
                Multi-Chain Asset Support
              </h3>
            </div>
            {/* Bottom Left Card Badge */}
            <div className="absolute bottom-4 left-4 w-7 h-7 rounded-full border border-blue-100 bg-blue-50/50 flex items-center justify-center text-blue-600">
              <FiCreditCard className="text-[10px]" />
            </div>
          </div>

          {/* Card 4: Global Network */}
          <div className="bg-[#f8fafc] border border-gray-100 rounded-3xl p-6 flex flex-col items-center text-center justify-center min-h-[180px] md:min-h-[190px] relative overflow-hidden group hover:border-gray-200 transition duration-300">
            {/* Watermark Background Icon */}
            <FiWifi className="absolute text-[140px] md:text-[160px] text-gray-200/20 pointer-events-none select-none z-0" />
            
            <div className="relative z-10 flex flex-col items-center">
              <FiWifi className="text-[#0d9488] text-2xl md:text-3xl mb-3" />
              <h3 className="text-sm md:text-base font-bold text-[#0f172a] leading-tight px-4 md:px-0">
                Global Network Support
              </h3>
            </div>
            {/* Bottom Left Card Badge */}
            <div className="absolute bottom-4 left-4 w-7 h-7 rounded-full border border-blue-100 bg-blue-50/50 flex items-center justify-center text-blue-600">
              <FiCreditCard className="text-[10px]" />
            </div>
          </div>

          {/* Card 5: No-KYC Cards */}
          <div className="bg-[#f8fafc] border border-gray-100 rounded-3xl p-6 flex flex-col items-center text-center justify-center min-h-[180px] md:min-h-[190px] relative overflow-hidden group hover:border-gray-200 transition duration-300">
            {/* Watermark Background Icon */}
            <FiUserX className="absolute text-[140px] md:text-[160px] text-gray-200/20 pointer-events-none select-none z-0" />
            
            <div className="relative z-10 flex flex-col items-center">
              <FiFileText className="text-[#ef4444] text-2xl md:text-3xl mb-3" />
              <h3 className="text-sm md:text-base font-bold text-[#0f172a] mb-1.5 leading-tight">No-KYC crypto cards</h3>
              <p className="text-gray-500 text-xs leading-relaxed max-w-[180px] px-2 md:px-0">
                allow you to spend your cryptocurrency without providing personal identification documents.
              </p>
            </div>
            {/* Bottom Left Card Badge */}
            <div className="absolute bottom-4 left-4 w-7 h-7 rounded-full border border-blue-100 bg-blue-50/50 flex items-center justify-center text-blue-600">
              <FiCreditCard className="text-[10px]" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}