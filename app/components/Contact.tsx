"use client";

import React, { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Copy, Check, X, Phone } from 'lucide-react';
import localFont from 'next/font/local';
import FadeInSection from './FadeInSection';

const aspergit = localFont({
  src: '../fonts/aspergit/Aspergit.otf',
  display: 'swap',
});

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false); 
  const [copiedField, setCopiedField] = useState<string | null>(null);


  const handleClose = () => {
    setIsClosing(true); 
    setTimeout(() => {
      setIsModalOpen(false);
      setIsClosing(false);  
    }, 200); 
  };

  const handleCopy = (text: string, field: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
      });
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
      } catch (err) {
        console.error('Unable to copy', err);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <section
      id="contacts"
      className={`pt-50 pb-20 px-6 bg-[#123524] border-gray-100 relative ${aspergit.className}`}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          0% { opacity: 0; transform: scale(0.95) translateY(10px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes popOut {
          from { opacity: 1; transform: scale(1) translateY(0); }
          to { opacity: 0; transform: scale(0.95) translateY(10px); }
        }

        .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
        .animate-popIn { animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        
        .animate-fadeOut { animation: fadeOut 0.2s ease-in forwards; }
        .animate-popOut { animation: popOut 0.2s ease-in forwards; }
      `}</style>

      <FadeInSection>
        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold text-white mb-6">Get In Touch</h2>

          <p className="text-lg text-gray-200 mb-12 max-w-2xl mx-auto">
            Have a project or opportunity in mind? I’m open to internships and freelance work — happy to collaborate and grow together. Feel free to reach out anytime.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">

            <button
              onClick={() => setIsModalOpen(true)}
              className="flex flex-col items-center p-6 bg-white rounded-xl border border-gray-100 shadow-md hover:shadow-xl hover:border-[#728C00] hover:-translate-y-1 transition-all group cursor-pointer duration-300"
            >
              <div className="p-4 bg-white rounded-full shadow-sm mb-4 text-[#8ba888] group-hover:text-[#44624a] transition-colors">
                <Mail size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Email & Phone</h3>
              <p className="text-gray-500 text-sm mt-2">Click to view details</p>
            </button>

            <a
              href="https://www.linkedin.com/in/abrahampilarosman/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 bg-white rounded-xl border border-gray-100 shadow-md hover:shadow-xl hover:border-[#728C00] hover:-translate-y-1 transition-all group duration-300"
            >
              <div className="p-4 bg-white rounded-full shadow-sm mb-4 text-[#8ba888] group-hover:text-[#44624a] transition-colors">
                <Linkedin size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">LinkedIn</h3>
              <p className="text-gray-500 text-sm mt-2">Connect with me</p>
            </a>

            <a
              href="https://github.com/Presudeos"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center p-6 bg-white rounded-xl border border-gray-100 shadow-md hover:shadow-xl hover:border-[#728C00] hover:-translate-y-1 transition-all group duration-300"
            >
              <div className="p-4 bg-white rounded-full shadow-sm mb-4 text-[#8ba888] group-hover:text-[#44624a] transition-colors">
                <Github size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">GitHub</h3>
              <p className="text-gray-500 text-sm mt-2">Check my repos</p>
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-300 text-sm">
            <MapPin size={16} />
            <span>Based in Tangerang, Indonesia</span>
          </div>
        </div>
      </FadeInSection>

      {isModalOpen && (
        <div 
          className={`fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm ${
            isClosing ? 'animate-fadeOut' : 'animate-fadeIn'
          }`}
          onClick={handleClose}
        >
          <div 
            className={`bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative ${
              isClosing ? 'animate-popOut' : 'animate-popIn'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full p-1 transition"
            >
              <X size={24} />
            </button>

            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-left">Contact Details</h3>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[#728C00] uppercase tracking-wider">Email</span>
                  <Mail size={16} className="text-gray-400" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-medium break-all">abrahampilaro@gmail.com</span>
                  <button
                    onClick={() => handleCopy('abrahampilaro@gmail.com', 'email')}
                    className="p-2 ml-2 hover:bg-white rounded-lg transition-colors text-gray-500 hover:text-[#728C00] border border-transparent hover:border-gray-200"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? <Check size={20} /> : <Copy size={20} />}
                  </button>
                </div>
              </div>

              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-[#728C00] uppercase tracking-wider">Phone / WhatsApp</span>
                  <Phone size={16} className="text-gray-400" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-900 font-medium">https://wa.me/+6289671679329</span>
                  <button
                    onClick={() => handleCopy('https://wa.me/+6289671679329', 'phone')}
                    className="p-2 ml-2 hover:bg-white rounded-lg transition-colors text-gray-500 hover:text-[#728C00] border border-transparent hover:border-gray-200"
                    title="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? <Check size={20} /> : <Copy size={20} />}
                  </button>
                </div>
              </div>
            </div>

            <p className="text-sm text-gray-400 mt-6 text-center">
              Feel free to contact me anytime!
            </p>
          </div>
        </div>
      )}
    </section>
  );
}