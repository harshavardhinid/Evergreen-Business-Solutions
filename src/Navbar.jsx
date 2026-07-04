import React, { useState } from 'react';

export default function Navbar({ page, setPage }) {
  const [isOpen, setIsOpen] = useState(false);
  
  const navLinks = ["Home", "About", "Solutions", "Products", "Portfolio", "Careers", "Contact"];

  const handleNavClick = (link) => {
    setPage(link);
    setIsOpen(false);
  };

  return (
    <nav className="flex items-center px-6 md:px-12 py-4 bg-white w-full shadow-md sticky top-0 z-50">
      
      {/* 1. LEFT: Real Image Logo */}
      <div 
        className="flex items-center cursor-pointer z-50 w-[200px]" 
        onClick={() => handleNavClick("Home")}
      >
        <img 
          src="/logo-egbs.png" 
          alt="EGBS Logo" 
          className="h-8 md:h-10 lg:h-12 w-auto object-contain" 
        />
      </div>

      {/* 2. CENTER: Main Links Section (Forced back to the middle) */}
      <ul className="hidden lg:flex flex-1 items-center justify-center gap-6 lg:gap-10 font-bold text-gray-800">
        {navLinks.map((link) => (
          <li
            key={link}
            onClick={() => handleNavClick(link)}
            className={`cursor-pointer transition-all duration-200 hover:text-blue-600 ${
              page === link 
                ? "text-blue-600 border-b-2 border-blue-600 pb-1" 
                : ""
            }`}
          >
            {link}
          </li>
        ))}
      </ul>

      {/* 3. RIGHT: Invisible spacer to balance the layout and keep the links centered */}
      <div className="hidden lg:block w-[200px]"></div>

      {/* Hamburger Menu Icon (Visible ONLY on Mobile) */}
      <button 
        className="lg:hidden ml-auto text-blue-900 hover:text-blue-600 focus:outline-none z-50"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle mobile menu"
      >
        <svg className="w-8 h-8 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Dropdown Menu (Activates on Hamburger Click) */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 lg:hidden flex flex-col px-6 py-6 transition-all z-40">
          <ul className="flex flex-col gap-6 font-bold text-gray-800">
            {navLinks.map((link) => (
              <li
                key={link}
                onClick={() => handleNavClick(link)}
                className={`cursor-pointer text-lg transition-all duration-200 ${
                  page === link ? "text-blue-600" : "hover:text-blue-600"
                }`}
              >
                {link}
              </li>
            ))}
          </ul>
        </div>
      )}

    </nav>
  );
}