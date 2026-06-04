

"use client";
import { FiLink, FiZap, FiGlobe } from "react-icons/fi";

const stepsData = [
  {
    step: "1. Credit Balance",
    desc: "Add USDT, USDC, BTC, ETH, or other supported cryptocurrencies to your Kripicard account.",
    icon: <FiLink className="text-lime-300 text-2xl" />,
  },
  {
    step: "2. Issue & Top Up Card",
    desc: "Generate your instant virtual card in seconds and load it with funds from your balance.",
    icon: <FiZap className="text-lime-300 text-2xl" />,
  },
  {
    step: "3. Spend",
    desc: "Use your Kripicard at 90M+ merchants worldwide anywhere Mastercard or Visa is accepted.",
    icon: <FiGlobe className="text-lime-300 text-2xl" />,
  },
];

export default function Steps() {
  return (
    <section className="relative bg-black text-white py-20 px-6 md:px-16 flex flex-col items-center overflow-hidden">
      
      {/* 1. Soft green glow at the very top of the section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-lime-500/10 blur-[100px] rounded-full pointer-events-none z-0"></div>

      {/* 2. Soft green glow directly behind the headings */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[450px] h-[200px] bg-lime-500/10 blur-[120px] rounded-full pointer-events-none z-0"></div>

      {/* 3. Soft green glow in the center behind the cards */}
      <div className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-lime-500/5 blur-[150px] rounded-full pointer-events-none z-0"></div>

      {/* Headings - Responsive Alignment */}
      <div className="text-left md:text-center w-full max-w-3xl mb-16 z-10 relative flex flex-col items-start md:items-center">
        {/* Added "Reloadable" before "Crypto" as requested by the client */}
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-white">
          Reloadable Crypto Virtual Cards with Global Access
        </h2>
        <p className="text-white text-sm md:text-base opacity-90">
          Get started with your crypto VCC in three simple steps
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl z-10">
        {stepsData.map((item, index) => (
          <div 
            key={index} 
            className="bg-[#0f0f11] border border-gray-900 rounded-2xl p-8 flex flex-col items-start md:items-center text-left md:text-center hover:border-lime-500/20 transition duration-300 shadow-lg relative overflow-hidden"
          >
            {/* Soft background glow: mobile par left-10, desktop par center */}
            <div className="absolute top-0 left-10 md:left-1/2 md:-translate-x-1/2 w-28 h-28 bg-lime-400/5 blur-2xl rounded-full pointer-events-none z-0"></div>

            {/* Icon Box with Lime Glow around it */}
            <div className="relative mb-6 z-10">
              {/* Outer green glow layer */}
              <div className="absolute inset-0 bg-lime-400/20 blur-md rounded-xl"></div>
              {/* Main Icon Container */}
              <div className="relative bg-[#1f2015] w-14 h-14 rounded-xl flex items-center justify-center border border-lime-500/30 shadow-[0_0_15px_rgba(163,230,53,0.15)]">
                {item.icon}
              </div>
            </div>

            {/* Step Title */}
            <h3 className="text-xl font-bold mb-4 text-white z-10">
              {item.step}
            </h3>

            {/* Step Description */}
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs z-10">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}