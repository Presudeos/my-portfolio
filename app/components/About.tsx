import React from 'react';
import Image from 'next/image'; 
import { SiLaravel, SiFlutter, SiReact, SiNextdotjs, SiTailwindcss, SiMysql, SiGit } from "react-icons/si";
import localFont from 'next/font/local'; 
import FadeInSection from './FadeInSection'; 

const aspergit = localFont({
  src: '../fonts/aspergit/Aspergit.otf', 
  display: 'swap',
});

export default function About() {
  const skills = [
    { name: "Laravel", icon: <SiLaravel className="text-[#FF2D20] text-4xl mb-2" /> },
    { name: "Flutter", icon: <SiFlutter className="text-[#02569B] text-4xl mb-2" /> },
    { name: "React", icon: <SiReact className="text-[#61DAFB] text-4xl mb-2" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black text-4xl mb-2" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-[#06B6D4] text-4xl mb-2" /> },
    { name: "MySQL", icon: <SiMysql className="text-[#4479A1] text-4xl mb-2" /> },
    { name: "Git", icon: <SiGit className="text-[#F05032] text-4xl mb-2" /> },
  ];

  const carouselItems = [...skills, ...skills];

  return (
    <section 
      id="about" 
      className={`py-20 px-6 bg-[#123524] overflow-hidden ${aspergit.className}`}
    >
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>

      <FadeInSection>
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          
          <div className="w-full md:w-1/3 aspect-square relative rounded-2xl border-4 border-white shadow-xl overflow-hidden shrink-0">
             <Image 
               src="/images/image_profiles/profile3.jpeg" 
               alt="Abraham Pilar Osman"
               fill 
               className="object-cover" 
               sizes="(max-width: 768px) 100vw, 33vw" 
               priority 
             />
          </div>

          <div className="w-full md:w-2/3 min-w-0">
            <h2 className="text-4xl font-bold text-white mb-6">About Me</h2>
            
            <p className="text-lg text-gray-200 leading-relaxed mb-6">
              I am a Full Stack Developer specializing in both <span className="font-bold text-white">Web and Mobile Application Development</span>. 
              Based in Indonesia, I am currently in my 6th semester at Universitas Multimedia Nusantara, actively balancing academics with real-world projects.
            </p>
            
            <p className="text-lg text-gray-200 leading-relaxed mb-10">
              When I&apos;m not debugging code, I&apos;m likely playing drums for my church or volunteering in sports. 
              I believe the discipline of music and sports translates directly to cleaner code and better teamwork.
            </p>

          </div>
        </div>
        
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Tech Stack</h3>
          
          <div 
            className="relative w-full"
            style={{
              maskImage: 'linear-gradient(to right, transparent, black 8%, black 93%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 93%, transparent)'
            }}
          >
            <div className="flex w-max animate-scroll gap-6">
              {carouselItems.map((skill, index) => (
                <div 
                  key={index} 
                  className="w-32 p-4 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-lg hover:border-[#728C00] hover:-translate-y-1.5 group"
                >
                  <div className="transform transition-transform duration-400 group-hover:scale-110">
                    {skill.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">{skill.name}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}