"use client";

import React, { useRef, useState, useEffect } from 'react';
import { Github, X, ExternalLink } from 'lucide-react'; 
import Image from 'next/image'; 
import localFont from 'next/font/local'; 
import { motion, useScroll, useTransform, useSpring, AnimatePresence, MotionValue } from 'framer-motion'; 

const aspergit = localFont({
  src: '../fonts/aspergit/Aspergit.otf', 
  display: 'swap',
});

interface ProjectProps {
  title: string;
  description: string;
  techStack: string[];
  githubLink: string;
  demoLink: string;
  image?: string; 
}

const myProjects: ProjectProps[] = [
  {
    title: "Jakarta Schools Football (JSC)",
    description: "The official digital platform for the Jakarta Schools Competition.",
    techStack: ["Laravel", "PHP", "MySQL"],
    githubLink: "", // Empty string to indicate private code
    demoLink: "https://www.jakartaschoolsfootball.com/", 
    image: "/images/image_projects/jsc.png" 
  },
  {
    title: "Resonance of The Archipelago",
    description: "Exploring the rich history of traditional Indonesian instruments.",
    techStack: ["React", "Vite", "Tailwind"],
    githubLink: "https://github.com/Presudeos/Resonance-of-the-Archipelago",
    demoLink: "#",
    image: "/images/image_projects/resonance_of_the_archipelago.png"
  },
  {
    title: "Cemanting Art",
    description: "Digitizing and promoting the unique cultural heritage of Batik Cemanting.",
    techStack: ["Flutter", "Dart", "Android/iOS"],
    githubLink: "https://github.com/Presudeos/Cemanting-Art",
    demoLink: "#",
    image: "/images/image_projects/cemanting_art.png"
  },
  {
    title: "Stratify",
    description: "Mobile workspace for sentiment analysis on text data.",
    techStack: ["Kotlin", "Android", "Firebase"],
    githubLink: "https://github.com/Presudeos/Stratify_App",
    demoLink: "#",
    image:"/images/image_projects/stratify_app.png"
  },
];

const carouselItems = [...myProjects, ...myProjects]; 

const ProjectCard = ({ 
  project, 
  onClick, 
  index, 
  totalItems, 
  currentRotation 
}: { 
  project: ProjectProps, 
  onClick: () => void, 
  index: number, 
  totalItems: number, 
  currentRotation: MotionValue<number> 
}) => {
  const [styles, setStyles] = useState<{
    opacity: number;
    filter: string;
    pointerEvents: React.CSSProperties['pointerEvents']; 
  }>({ opacity: 1, filter: 'blur(0px)', pointerEvents: 'auto' });

  const baseAngle = index * (360 / totalItems);

  useEffect(() => {
    const unsubscribe = currentRotation.on("change", (latestRotation: number) => {
      const currentAngle = (baseAngle + latestRotation) % 360;
      
      let distanceToFront = Math.abs(currentAngle);
      if (distanceToFront > 180) distanceToFront = 360 - distanceToFront;

      let opacity = 1;
      let blur = 0;

      let pointerEvents: React.CSSProperties['pointerEvents'] = 'auto';

      if (distanceToFront < 45) {
        opacity = 1;
        blur = 0;
        pointerEvents = 'auto';
      } else if (distanceToFront < 100) {
        opacity = 1 - ((distanceToFront - 45) / 55) * 0.6; 
        blur = ((distanceToFront - 45) / 55) * 4; 
        pointerEvents = 'none'; 
      } else {
        opacity = 0.3;
        blur = 8;
        pointerEvents = 'none';
      }

      setStyles({ opacity, filter: `blur(${blur}px)`, pointerEvents });
    });

    return () => unsubscribe();
  }, [currentRotation, baseAngle]);

  return (
    <div 
      onClick={styles.pointerEvents === 'auto' ? onClick : undefined}
      style={{
        opacity: styles.opacity,
        filter: styles.filter,
        pointerEvents: styles.pointerEvents,
        transition: 'opacity 0.2s, filter 0.2s' 
      }}
      className="bg-white w-[300px] md:w-[400px] h-[500px] rounded-xl overflow-hidden border border-gray-200 shadow-sm flex flex-col backface-hidden transform-gpu relative z-30 cursor-pointer hover:border-[#728C00] group"
    >
      
      <div className="h-52 bg-gray-800 relative flex items-center justify-center text-white/50 overflow-hidden shrink-0">
        {project.image ? (
          <Image 
            src={project.image} 
            alt={project.title} 
            fill 
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 400px"
          />
        ) : (
          <span className="text-sm">Project Preview</span>
        )}
        
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
           <span className="opacity-0 group-hover:opacity-100 bg-white/90 text-gray-900 px-4 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              View Details
           </span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow bg-white">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
        <p className="text-gray-600 mb-4 text-sm leading-relaxed flex-grow line-clamp-4">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech, i) => (
            <span key={i} className="px-2 py-1 text-xs font-semibold text-[#728C00] bg-[#728C00]/10 rounded-md">
              {tech}
            </span>
          ))}
        </div>
        
        <div className="pt-4 border-t border-gray-100 mt-auto text-xs text-gray-400 uppercase tracking-wider font-semibold">
          Click to see links
        </div>
      </div>
    </div>
  );
};

export default function Projects() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectProps | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const rotation = useTransform(smoothProgress, [0, 1], [0, 360]);
  const RADIUS = 600; 

  return (
    <section 
      ref={containerRef} 
      id="projects" 
      className={`relative h-[400vh] bg-[#123524] ${aspergit.className}`}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden perspective-1000">
        
        <div className="absolute top-12 md:top-20 text-center z-10 px-4">
          <h2 className="text-4xl font-bold text-white mb-2">Featured Projects</h2>
          <p className="text-gray-200 text-sm md:text-base">
            Scroll to rotate the carousel • Click a card for details
          </p>
        </div>

        <div className="relative w-full max-w-[1000px] h-[500px] flex items-center justify-center pointer-events-none">
          <motion.div 
            style={{ rotateY: rotation }}
            className="relative w-full h-full flex items-center justify-center transform-style-3d"
          >
            {carouselItems.map((project, index) => {
              const angle = index * (360 / carouselItems.length);
              
              return (
                <div 
                  key={index}
                  className="absolute left-0 top-0 w-full h-full flex items-center justify-center"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${RADIUS}px)`
                  }}
                >
                  <ProjectCard 
                    project={project} 
                    onClick={() => setSelectedProject(project)}
                    index={index}
                    totalItems={carouselItems.length}
                    currentRotation={rotation}
                  />
                </div>
              );
            })}
          </motion.div>
        </div>
        
        <div className="absolute left-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-r from-[#123524] to-transparent pointer-events-none z-20" />
        <div className="absolute right-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-l from-[#123524] to-transparent pointer-events-none z-20" />

      </div>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden relative z-10"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-white/50 hover:bg-white rounded-full transition-colors text-gray-800"
              >
                <X size={20} />
              </button>

              <div className="relative h-48 bg-gray-900">
                {selectedProject.image && (
                  <Image 
                    src={selectedProject.image} 
                    alt={selectedProject.title}
                    fill
                    className="object-cover opacity-80"
                  />
                )}
                <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/80 to-transparent w-full">
                   <h3 className="text-2xl font-bold text-white">{selectedProject.title}</h3>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.techStack.map((tech, i) => (
                    <span key={i} className="px-3 py-1 text-sm font-semibold text-[#728C00] bg-[#728C00]/10 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  {/* GitHub Button - Only renders if githubLink is present */}
                  {selectedProject.githubLink && (
                    <a 
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-gray-800 transition-colors"
                    >
                      <Github size={20} />
                      View Code
                    </a>
                  )}
                  
                  {/* Website Button - Only renders if demoLink is not "#" */}
                  {selectedProject.demoLink !== "#" && (
                    <a 
                      href={selectedProject.demoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 border border-gray-200 text-gray-900 py-3 rounded-xl font-bold hover:border-[#728C00] hover:text-[#728C00] transition-colors"
                    >
                      <ExternalLink size={20} />
                      Website
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; -webkit-font-smoothing: subpixel-antialiased; }
        .transform-gpu { transform: translateZ(0); }
      `}</style>
    </section>
  );
}