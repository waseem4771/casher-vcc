

"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const words = [
  "Online Services", "Business Tools", "Apple Pay", "Google Pay", 
  "Travel", "Gift Cards", "eSIM", "Global Shopping", 
  "Streaming Services", "Digital Subscriptions", "Freelancers", 
  "Agencies", "Digital Ads"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3000); 
    return () => clearInterval(interval);
  },[]);

  const currentWord = words[index];
  const isMultiWord = currentWord.split(" ").length > 1;

  return (
    // Set the entire section background to pure black (bg-black)
    <section className="flex flex-col md:flex-row w-full min-h-[480px] overflow-hidden bg-black">
      
      {/* Left Column Section */}
      <div className="w-full md:w-1/2 bg-black text-white py-12 px-6 md:py-16 md:pl-16 md:pr-10 flex flex-col justify-center relative items-start text-left">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight z-10 w-full">
          {isMultiWord ? (
            <>
              Instant Virtual Cards for <br />
              <span className="text-lime-300 block h-[50px] md:h-[60px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="block"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </>
          ) : (
            <>
              Instant Virtual Cards <br />
              <span className="block h-[50px] md:h-[60px]">
                <span className="text-white">for </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={words[index]}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="inline-block text-lime-300"
                  >
                    {words[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </>
          )}
        </h1>
        
        {/* Paragraph spacing */}
        <p className="text-gray-400 mt-6 mb-8 max-w-md z-10">
          Instant USDT virtual cards. Spend crypto anywhere with CasherCard&#39;s crypto virtual card solutions accepted worldwide.
        </p>
        
        <button className="bg-[#6b724b] text-lime-300 px-8 py-3 rounded-md font-bold hover:bg-[#5a603d] transition-all flex items-center gap-2 z-10">
          Get Started →
        </button>

        <div className="absolute bottom-0 left-0 w-60 h-60 md:w-80 md:h-80 bg-lime-900/40 blur-[120px] rounded-full z-0"></div>
      </div>

      {/* Right Column Section - Changed background from light gray to pure bg-black */}
      <div className="w-full md:w-1/2 bg-black flex justify-center items-center relative py-12 md:py-16 px-6">
        <Image src="/images/two-card.png" alt="Cards" width={550} height={350} className="z-10 w-full max-w-[400px] md:max-w-[550px]" />
        {/* Adjusted the glow intensity slightly to look elegant on pure black background */}
        <div className="absolute bottom-0 right-0 w-60 h-60 md:w-80 md:h-80 bg-lime-300/15 blur-[120px] rounded-full z-0"></div>
      </div>

    </section>
  );
}

