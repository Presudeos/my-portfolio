import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact"


export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">

      <Hero />

      <About />

      <Projects />

      <Contact />
      
      <footer className="py-8 text-center text-gray-350 text-sm bg-[#123524]">
        © {new Date().getFullYear()} Abraham. Built with Next.js.
      </footer>
    </main>
  );
}