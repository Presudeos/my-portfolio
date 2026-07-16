"use client";

import React, { useState } from 'react';
import localFont from 'next/font/local';
import { Menu, X } from 'lucide-react'; 

const aspergit = localFont({
  src: '../fonts/aspergit/Aspergit.otf', 
  display: 'swap',
});

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); 

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    setIsOpen(false); 
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false); 
    }
  };

  return (
    <nav className={`fixed w-full z-50 bg-[#123524]/95 backdrop-blur-md border-b border-white/20 ${aspergit.className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          <button 
            onClick={scrollToTop} 
            className="text-xl font-bold text-white tracking-wide hover:opacity-80 transition"
          >
            My Portfolio
          </button>
          
          <div className="hidden md:flex space-x-8">
             <button 
                onClick={() => scrollToSection('about')} 
                className="relative group text-white/90 hover:text-white transition-colors duration-300 font-medium"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-0.5">
                About
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 ease-out group-hover:w-full"></span>
            </button>

            <button 
                onClick={() => scrollToSection('projects')} 
                className="relative group text-white/90 hover:text-white transition-colors duration-300 font-medium"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-0.5">
                Projects
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 ease-out group-hover:w-full"></span>
            </button>
           
            <button 
                onClick={() => scrollToSection('contacts')} 
                className="relative group text-white/90 hover:text-white transition-colors duration-300 font-medium"
            >
              <span className="block transition-transform duration-300 group-hover:-translate-y-0.5">
                Contact
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-white transition-all duration-300 ease-out group-hover:w-full"></span>
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white hover:text-gray-300 transition focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      <div 
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#123524] border-t border-white/10 px-4 pt-2 pb-6 space-y-2 flex flex-col items-center shadow-xl">
          <button 
            onClick={() => scrollToSection('about')}
            className="w-full text-center py-3 text-white hover:bg-white/10 rounded-lg transition text-lg font-medium"
          >
            About
          </button>
          <button 
            onClick={() => scrollToSection('projects')}
            className="w-full text-center py-3 text-white hover:bg-white/10 rounded-lg transition text-lg font-medium"
          >
            Projects
          </button>
          <button 
            onClick={() => scrollToSection('contacts')}
            className="w-full text-center py-3 text-white hover:bg-white/10 rounded-lg transition text-lg font-medium"
          >
            Contact
          </button>
        </div>
      </div>
    </nav>
  );
}