

"use client";
import { useState } from "react";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { FaFacebookF, FaYoutube, FaSkype, FaTumblr, FaTelegramPlane } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log("Form Submitted:", formData);
  };

  return (
    // Section vertical padding: py-10, horizontal: px-4 on mobile, px-16 on desktop
    <section className="bg-white text-black py-10 md:py-16 px-4 md:px-16 flex flex-col items-center">
      <div className="w-full max-w-5xl flex flex-col md:flex-row justify-between gap-10 md:gap-16">
        
        {/* Left Column: Contact Form */}
        <form onSubmit={handleSubmit} className="w-full md:w-[50%] flex flex-col gap-4 md:gap-5">
          {/* Email Input */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-800 text-sm font-medium">Your email</label>
            <input 
              type="email"
              required
              className="w-full p-3 bg-gray-100/80 border border-transparent rounded-md text-sm focus:bg-white focus:border-gray-300 outline-none transition-all"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          {/* Subject Input */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-800 text-sm font-medium">Subject</label>
            <input 
              type="text"
              required
              className="w-full p-3 bg-gray-100/80 border border-transparent rounded-md text-sm focus:bg-white focus:border-gray-300 outline-none transition-all"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-800 text-sm font-medium">Your message</label>
            <textarea 
              rows={6}
              required
              className="w-full p-3 bg-gray-100/80 border border-transparent rounded-md text-sm focus:bg-white focus:border-gray-300 outline-none resize-none transition-all"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          {/* Blue Submit Button */}
          <button 
            type="submit" 
            className="bg-[#0284c7] hover:bg-[#0369a1] text-white font-bold py-3 px-8 rounded-md w-fit text-sm transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
          >
            Submit
          </button>
        </form>

        {/* Right Column: Live Support Info */}
        <div className="w-full md:w-[45%] flex flex-col items-start mt-4 md:mt-0">
          {/* Header Text */}
          <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-6 md:mb-8 leading-tight">
            Live chat support available. Call is not necessary.
          </h3>

          {/* Contact Details List */}
          <div className="flex flex-col gap-5 md:gap-6 w-full mb-8">
            
            {/* 1. Location Item */}
            <div className="flex items-center gap-4">
              {/* Circular Pink Outlined Icon */}
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#e91e63] text-[#e91e63] flex items-center justify-center shrink-0">
                <FiMapPin className="text-base md:text-lg" />
              </div>
              <span className="text-gray-700 text-xs md:text-sm leading-relaxed font-medium">
                40 Argyle Street,, Mitchell Lane, Glasgow G2 8AD
              </span>
            </div>

            {/* 2. Phone Item */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#e91e63] text-[#e91e63] flex items-center justify-center shrink-0">
                <FiPhone className="text-base md:text-lg" />
              </div>
              <span className="text-gray-700 text-xs md:text-sm leading-relaxed font-medium">
                +(44) 740 0733793
              </span>
            </div>

            {/* 3. Email Item */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#e91e63] text-[#e91e63] flex items-center justify-center shrink-0">
                <FiMail className="text-base md:text-lg" />
              </div>
              {/* Pink color link */}
              <a href="mailto:support@cashercard.com" className="text-[#e91e63] text-xs md:text-sm font-semibold hover:underline">
                support@cashercard.com
              </a>
            </div>

          </div>

          {/* Bottom Left: Telegram Info and Social Icons Row */}
          <div className="flex flex-row items-center justify-between w-full mt-2 border-t border-gray-100 pt-6 flex-wrap gap-4">
            
            {/* Telegram Info with brand Logo Icon (Removed "telegram" text as requested) */}
            <div className="flex items-center gap-3">
              {/* Circular Telegram Icon */}
              <div className="w-10 h-10 rounded-full bg-[#0088cc] text-white flex items-center justify-center shadow-sm">
                <FaTelegramPlane className="text-xl" />
              </div>
              {/* Only @CasherCard text remains next to the blue logo icon */}
              <span className="text-[#ef4444] font-bold text-sm md:text-base leading-tight">
                @CasherCard
              </span>
            </div>

            {/* Social Icons Row */}
            <div className="flex items-center gap-4 md:gap-5">
              <a href="#" className="text-[#3b5998] text-lg md:text-xl hover:scale-110 transition"><FaFacebookF /></a>
              <a href="#" className="text-[#ff0000] text-lg md:text-xl hover:scale-110 transition"><FaYoutube /></a>
              <a href="#" className="text-[#00aff0] text-lg md:text-xl hover:scale-110 transition"><FaSkype /></a>
              <a href="#" className="text-[#35465c] text-lg md:text-xl hover:scale-110 transition"><FaTumblr /></a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}