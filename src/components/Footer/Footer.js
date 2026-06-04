

"use client";
import Link from "next/link"; // Imported Next.js Link component safely
import { 
  FaYoutube, FaRedditAlien, FaFacebookF, FaTelegramPlane, 
  FaInstagram, FaTiktok, FaTwitter, FaEnvelope, FaChevronDown 
} from "react-icons/fa";
import { SiX } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="w-full flex flex-col">
      
      {/* 1. TOP FOOTER (Deep Dark Navy Blue Background) */}
      <div className="bg-[#060b27] text-white py-16 px-6 md:px-16 z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 md:gap-6">
          
          {/* Column 1: Language Dropdown */}
          <div className="flex flex-col items-start gap-4">
            <span className="text-gray-400 font-bold text-sm">Language</span>
            <div className="border border-gray-700 bg-[#0c1335] text-white px-4 py-2 rounded flex items-center gap-3 w-fit text-xs md:text-sm cursor-pointer select-none">
              <span className="font-medium">GB English</span>
              <FaChevronDown className="text-gray-400 text-xs" />
            </div>
          </div>

          {/* Column 2: Product Links */}
          <div className="flex flex-col items-start gap-3">
            <span className="text-gray-400 font-bold text-sm">Product</span>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Virtual Credit card</a>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Expense Management</a>
            {/* Removed black background box - now matches the styling of other links */}
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">
              Referral Program
            </a>
          </div>

          {/* Column 3: Payment Cards Links */}
          <div className="flex flex-col items-start gap-3">
            <span className="text-gray-400 font-bold text-sm">Payment cards</span>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Advertising card</a>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Subscription card</a>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Travel and aviation card</a>
          </div>

          {/* Column 4: Enterprise Services */}
          <div className="flex flex-col items-start gap-3">
            <span className="text-gray-400 font-bold text-sm">Enterprise services</span>
            {/* Removed black background box - now styled as a simple text link connected to client's website */}
            <a 
              href="https://globalvisacards.com/sponsor/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors"
            >
              Sponsor
            </a>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Report export</a>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Permission system</a>
          </div>

          {/* Column 5: Legal Info and Small Social Icons */}
          <div className="flex flex-col items-start gap-3">
            <span className="text-gray-400 font-bold text-sm">Legal info</span>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">Privacy Policy</a>
            
            {/* New Contact Us link added right below Privacy Policy */}
            <Link href="/contact" className="text-gray-300 hover:text-white text-xs md:text-sm transition-colors">
              Contact Us
            </Link>
            
            {/* Tiny social buttons below Legal Info */}
            <div className="flex items-center gap-3 mt-3">
              <a href="https://t.me/CasherCard" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition">
                <FaTwitter className="text-xs" />
              </a>
              <a href="https://t.me/CasherCard" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition">
                <FaTelegramPlane className="text-xs" />
              </a>
              {/* Envelope Mail icon now linked directly to the /contact page */}
              <Link href="/contact" className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition">
                <FaEnvelope className="text-xs" />
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* 2. BOTTOM FOOTER (Darker Slate Gray Background) */}
      <div className="bg-[#1d2433] text-gray-400 py-8 px-6 md:px-16 z-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Left: Join Community and Social Row */}
          <div className="flex flex-col lg:flex-row items-center gap-6 w-full lg:w-auto">
            <span className="text-[#f5c300] font-medium text-lg text-center lg:text-left min-w-max">
              Join our community
            </span>
            {/* White Circular Social Badges with Black Icons */}
            <div className="flex items-center justify-center gap-3 flex-wrap">
              {[
                { icon: <SiX className="text-xs" />, url: "https://t.me/CasherCard" },
                { icon: <FaYoutube className="text-xs" />, url: "#" },
                { icon: <FaRedditAlien className="text-xs" />, url: "#" },
                { icon: <FaFacebookF className="text-xs" />, url: "#" },
                { icon: <FaTelegramPlane className="text-xs" />, url: "https://t.me/CasherCard" },
                { icon: <FaInstagram className="text-xs" />, url: "#" },
                { icon: <FaTiktok className="text-xs" />, url: "#" },
              ].map((item, i) => (
                <a 
                  key={i} 
                  href={item.url} 
                  target={item.url !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-all duration-200 cursor-pointer shadow-sm"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Disclaimer Text - Aligned left (text-left) */}
          <p className="text-xs text-gray-300 font-semibold leading-normal text-left max-w-xl">
            The product names, logos and brands used on this website are for identification purposes only. All trademarks and registered trademarks are the property of their respective owners. CasherCard is not affiliated with the respective companies.
          </p>

        </div>
      </div>

    </footer>
  );
}