import Navbar from "@/components/layout/navbar";
import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import HowItWorks from "@/components/sections/how-it-works";
import Contact from "@/components/sections/contact";
import Footer from "@/components/layout/footer";
import ParticleBackground from "@/components/particle-background";
import Chatbot from "@/components/chatbot";
import PerformanceMonitor from "@/components/performance-monitor";

export default function Home() {
  return (
    <main className="min-h-screen relative theme-transition">
      <ParticleBackground />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <Contact />
      <Footer />
      <Chatbot />
      <PerformanceMonitor />
    </main>
  );
}
