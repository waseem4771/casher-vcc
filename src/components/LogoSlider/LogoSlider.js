
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SiGoogleads, SiFacebook, SiX, SiTiktok, SiOpenai, SiDeepmind } from "react-icons/si";
import { FaAmazon } from "react-icons/fa";
import { MdStorefront } from "react-icons/md"; 
import { FiShoppingBag } from "react-icons/fi"; 

// List of logos with their names and icons
const logos = [
  { name: "Google Ads", icon: <SiGoogleads color="#4285F4" /> },
  { name: "Facebook Ads", icon: <SiFacebook color="#1877F2" /> },
  { name: "Twitter Ads", icon: <SiX color="#000000" /> },
  { name: "TikTok Ads", icon: <SiTiktok color="#000000" /> },
  { name: "OpenAI", icon: <SiOpenai color="#000000" /> },
  { name: "DeepMind", icon: <SiDeepmind color="#000000" /> },
  { name: "Amazon", icon: <FaAmazon color="#232F3E" /> },
  { name: "Walmart", icon: <MdStorefront color="#0071CE" /> },
  { name: "Lazada", icon: <FiShoppingBag color="#F57224" /> },
];

export default function LogoSlider() {
  // Set default duration to 30 seconds to make desktop speed slightly slower
  const [duration, setDuration] = useState(30);

  useEffect(() => {
    // If mobile screen, set duration to 18 seconds to make it faster
    if (window.innerWidth < 768) {
      setDuration(18); 
    }
  }, []);

  return (
    <div className="w-full bg-white py-6 md:py-10 overflow-hidden border-b border-gray-100 flex flex-nowrap">
      
      {/* First sliding container */}
      <motion.div
        className="flex gap-6 md:gap-10 pr-6 md:pr-10 shrink-0 whitespace-nowrap"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ 
          duration: duration, 
          ease: "linear", 
          repeat: Infinity 
        }}
      >
        {logos.map((item, i) => (
          <div 
            key={i} 
            className="flex items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 border border-gray-200 rounded-full min-w-max hover:border-gray-400 transition-colors cursor-default"
          >
            <div className="text-lg md:text-xl flex items-center">{item.icon}</div>
            <span className="text-xs md:text-sm font-semibold text-gray-700">{item.name}</span>
          </div>
        ))}
      </motion.div>

      {/* Second identical container for perfect seamless looping */}
      <motion.div
        className="flex gap-6 md:gap-10 pr-6 md:pr-10 shrink-0 whitespace-nowrap"
        animate={{ x: ["0%", "-100%"] }}
        transition={{ 
          duration: duration, 
          ease: "linear", 
          repeat: Infinity 
        }}
      >
        {logos.map((item, i) => (
          <div 
            key={i} 
            className="flex items-center gap-2 md:gap-3 px-4 py-2 md:px-6 md:py-3 border border-gray-200 rounded-full min-w-max hover:border-gray-400 transition-colors cursor-default"
          >
            <div className="text-lg md:text-xl flex items-center">{item.icon}</div>
            <span className="text-xs md:text-sm font-semibold text-gray-700">{item.name}</span>
          </div>
        ))}
      </motion.div>

    </div>
  );
}