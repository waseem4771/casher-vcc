


"use client";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

export default function FloatingSupport() {
  return (
    // Changed left positioning to right positioning (right-4 bottom-4, md:right-6 md:bottom-6)
    <div className="fixed right-4 bottom-4 md:right-6 md:bottom-6 flex flex-col gap-3 z-50">
      
      {/* Telegram Support Button - Styled as matching rounded square */}
      <a 
        href="https://t.me/CasherCard" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-[14px] bg-[#0088cc] text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300 cursor-pointer"
        title="Chat on Telegram"
      >
        <FaTelegramPlane className="text-xl md:text-2xl" />
      </a>

      {/* WhatsApp Support Button - Designed exactly as the rounded square in the screenshot */}
      <a 
        href="https://wa.me/447400733793" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-[14px] bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:scale-110 transition duration-300 cursor-pointer"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-xl md:text-2xl" />
      </a>

    </div>
  );
}