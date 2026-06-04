

"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlusCircle, FiMinusCircle } from "react-icons/fi";

const faqData = [
  {
    question: "Which blockchain networks and assets are supported for deposits?",
    answer: "We support major networks including Bitcoin, Ethereum (ERC20), BNB Smart Chain (BEP20), and Tron (TRC20). You can deposit popular assets like BTC, ETH, USDT, and USDC.",
  },
  {
    question: "Can spending limits be set for each virtual card?",
    answer: "Yes, you can customize and set daily, weekly, or total spending limits for each virtual card directly from your dashboard at any time.",
  },
  {
    question: "Can multiple sub-accounts be managed at the same time?",
    answer: "Yes, our platform allows you to create and manage multiple sub-accounts simultaneously, making it easy to track spending across different teams or ad campaigns.",
  },
];

export default function FAQ() {
  // Track which FAQ item is currently open
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    // Reduced vertical padding: py-8 for mobile, md:py-10 for laptop screens
    <section className="bg-white text-black py-8 md:py-10 px-4 md:px-8 flex flex-col items-center">
      
      {/* Responsive Title Size & Spacing */}
      <h2 className="text-2xl md:text-3xl font-bold text-[#0f172a] mb-6 md:mb-8 tracking-tight text-center">
        FAQ
      </h2>

      {/* Accordion Wrapper */}
      <div className="w-full max-w-4xl flex flex-col gap-3 md:gap-4">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div 
              key={index}
              // Rounded corners: rounded-xl on mobile, rounded-2xl on desktop
              className="border border-gray-200/80 rounded-xl md:rounded-2xl bg-white shadow-sm overflow-hidden transition-all duration-300"
            >
              {/* Question Header (Button) - Responsive Padding */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center px-4 py-3.5 md:px-6 md:py-4 text-left font-medium text-gray-800 text-sm md:text-base hover:bg-gray-50/50 transition-colors cursor-pointer"
              >
                <span className="pr-4 leading-relaxed">{item.question}</span>
                {/* Custom circular Plus/Minus icon */}
                <div className="text-gray-400 text-lg md:text-xl shrink-0">
                  {isOpen ? <FiMinusCircle className="text-[#1d3cb3]" /> : <FiPlusCircle />}
                </div>
              </button>

              {/* Smooth Slide-down Animation for Answer - Responsive Padding */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-1 md:px-6 md:pb-5 text-gray-500 text-xs md:text-sm leading-relaxed border-t border-gray-100">
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}