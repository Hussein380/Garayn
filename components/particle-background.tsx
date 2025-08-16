"use client";

import { useEffect, useState, useMemo } from "react";
import { useTheme } from "next-themes";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
}

export default function ParticleBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isPerformanceMode, setIsPerformanceMode] = useState(false);
  const { theme } = useTheme();

  // Check for performance mode (reduced motion or slow device)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSlowDevice =
      navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;

    setIsPerformanceMode(prefersReducedMotion || isSlowDevice);
  }, []);

  // Memoize colors to prevent unnecessary recalculations
  const colors = useMemo(() => {
    if (theme === "dark") {
      return [
        "rgba(147, 51, 234, 0.1)", // primary (purple) - even lighter
        "rgba(0, 191, 255, 0.1)", // secondary (cyan) - even lighter
        "rgba(255, 0, 128, 0.1)", // accent (pink) - even lighter
      ];
    } else {
      return [
        "rgba(147, 51, 234, 0.05)", // primary (purple) - very light for light mode
        "rgba(0, 191, 255, 0.05)", // secondary (cyan) - very light for light mode
        "rgba(255, 0, 128, 0.05)", // accent (pink) - very light for light mode
      ];
    }
  }, [theme]);

  useEffect(() => {
    // Skip particles in performance mode
    if (isPerformanceMode) {
      setParticles([]);
      return;
    }

    const generateParticles = () => {
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      // Even more conservative particle count
      const maxParticles = Math.min(
        30, // Reduced from 50
        Math.floor((windowWidth * windowHeight) / 80000) // Increased divisor
      );
      const particleCount = Math.max(10, maxParticles); // Minimum 10, maximum 30

      const newParticles: Particle[] = [];

      for (let i = 0; i < particleCount; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2, // Even smaller particles (2-6px)
          color: colors[Math.floor(Math.random() * colors.length)],
          duration: Math.random() * 12 + 8, // Faster animation (8-20s)
          delay: Math.random() * 2, // Shorter delay
        });
      }

      setParticles(newParticles);
    };

    // Debounce resize events with longer delay
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(generateParticles, 500); // Increased debounce
    };

    generateParticles();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [colors, isPerformanceMode]);

  // Don't render anything in performance mode
  if (isPerformanceMode) {
    return null;
  }

  return (
    <div className="particles-container theme-transition">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle theme-transition"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            animationDuration: `${particle.duration}s`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
