

"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true); // To hide/show on scroll
  const [lastScrollY, setLastScrollY] = useState(0); // To track scroll direction
  const [isHoveredAtTop, setIsHoveredAtTop] = useState(false); // To show on hover at top

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show navbar at the very top of the page
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        // Scrolling down - hide navbar
        setIsVisible(false);
      } else {
        // Scrolling up - show navbar
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Navbar is visible if scrolled up OR hovered at the very top
  const showNavbar = isVisible || isHoveredAtTop;

  return (
    <>
      {/* Invisible top hover detector zone (16px height) */}
      <div 
        className="fixed top-0 left-0 w-full h-4 z-[49] pointer-events-auto"
        onMouseEnter={() => setIsHoveredAtTop(true)}
      />

      <nav 
        onMouseLeave={() => setIsHoveredAtTop(false)}
        // Added fixed positioning and slide transitions
        className={`fixed top-0 left-0 w-full bg-white text-black z-50 shadow-sm transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Main Header Container */}
        <div className="flex items-center justify-between px-6 py-6">
          {/* Logo */}
          <div className="flex items-center z-50">
            <Image src="/images/logo.png" alt="Logo" width={150} height={40} />
          </div>

          {/* Desktop Menu - Changed md:flex to lg:flex to prevent mobile squishing */}
          <div className="hidden lg:flex gap-8 font-medium">
            {/* Added real links from client's website inside href */}
            <a href="#" className="hover:text-lime-600 transition-colors">Virtual Cards</a>
            <a href="#" className="hover:text-lime-600 transition-colors">Gift card</a>
            <a 
              href="https://globalvisacards.com/review/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-lime-600 transition-colors"
            >
              Review
            </a>
            <a href="#" className="hover:text-lime-600 transition-colors">Referral Program</a>
            <a 
              href="https://globalvisacards.com/sponsor/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-lime-600 transition-colors"
            >
              Sponsor
            </a>
            <a href="#" className="hover:text-lime-600 transition-colors">Blog</a>
          </div>

          {/* Auth Buttons - Changed md:flex to lg:flex */}
          <div className="hidden lg:flex items-center gap-6">
            <a href="#" className="hover:text-lime-600">Sign in</a>
            <button className="bg-lime-300 text-black px-5 py-2 rounded-md font-bold hover:bg-lime-400 cursor-pointer">
              Get Your Card
            </button>
          </div>

          {/* Mobile Menu Toggle - Changed md:hidden to lg:hidden */}
          <button 
            className="lg:hidden text-2xl z-50 cursor-pointer" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Dropdown Menu - Changed md:hidden to lg:hidden */}
        {isOpen && (
          <div className="absolute top-20 left-0 w-full h-[calc(100vh-80px)] bg-white flex flex-col px-8 gap-6 lg:hidden z-40 border-t border-gray-200 pt-8">
            <a href="#" className="text-base font-medium hover:text-lime-600 border-b border-gray-100 pb-2">Virtual Cards</a>
            <a href="#" className="text-base font-medium hover:text-lime-600 border-b border-gray-100 pb-2">Gift card</a>
            <a 
              href="https://globalvisacards.com/review/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-base font-medium hover:text-lime-600 border-b border-gray-100 pb-2"
            >
              Review
            </a>
            <a href="#" className="text-base font-medium hover:text-lime-600 border-b border-gray-100 pb-2">Referral Program</a>
            <a 
              href="https://globalvisacards.com/sponsor/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-base font-medium hover:text-lime-600 border-b border-gray-100 pb-2"
            >
              Sponsor
            </a>
            <a href="#" className="text-base font-medium hover:text-lime-600 border-b border-gray-100 pb-2">Blog</a>
            
            <a href="#" className="text-base font-medium hover:text-lime-600">Sign in</a>
            <button className="bg-lime-300 text-black px-6 py-3 rounded-md font-bold w-fit mt-2 cursor-pointer">
              Get Your Card
            </button>
          </div>
        )}
      </nav>
    </>
  );
}