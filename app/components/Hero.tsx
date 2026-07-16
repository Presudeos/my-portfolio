"use client";

import { useState, useEffect } from 'react';
import localFont from 'next/font/local';
import FadeInSection from './FadeInSection'; 

const aspergit = localFont({
  src: '../fonts/aspergit/Aspergit.otf', 
  display: 'swap',
});

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = "Hi, I'm Abraham";

  useEffect(() => {
    window.scrollTo(0 , 0);
  }, []);

  useEffect(() => {
    if (text.length < fullText.length) {
      const timeout = setTimeout(() => {
        setText(fullText.slice(0, text.length + 1));
      }, 100); 
      return () => clearTimeout(timeout);
    }
  }, [text]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className={`h-screen flex flex-col justify-center items-center text-center px-4 bg-[#123524] ${aspergit.className}`}
    >
      <FadeInSection>
        <h1 
          className="text-5xl md:text-7xl font-bold text-white mb-4 h-[80px] md:h-[90px]"
          aria-label={fullText}
        >
          {text}
          <span className="animate-pulse text-white">|</span>
        </h1>

        <h2 className="text-xl md:text-2xl text-gray-200 mb-8 font-medium">
         Freelance Fullstack Web Developer & App Developer | Computer Science Undergraduate | Building Scalable Web Solutions
        </h2>

        <div className="flex gap-4 justify-center"> 
          <button 
            onClick={() => scrollToSection('projects')}
            className="bg-white border border-white text-[#355E3B] px-6 py-3 rounded-lg hover:bg-gray-100 hover:scale-105 transition font-bold"
          >
            View Projects
          </button>

          <button 
            onClick={() => scrollToSection('about')}
            className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-[#355E3B] transition font-bold"
          >
            About Me
          </button>
        </div>
      </FadeInSection>
    </section>
  );
}