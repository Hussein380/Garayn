"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [100, 0, 0, 100]);

  return (
    <motion.section
      id="about"
      ref={sectionRef}
      style={{ opacity, y }}
      className="section-padding relative"
    >
      <div className="container px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div className="inline-block">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-heading">
                About Quantro
              </h2>
              <div className="h-1 w-1/2 bg-primary mt-2"></div>
            </div>
            <p className="text-lg md:text-xl text-body">
              We specialize in building custom digital solutions that drive real
              business results. Our expertise spans from modern web applications
              to intelligent automation systems that streamline your operations.
            </p>
            <p className="text-lg md:text-xl text-body">
              At Quantro, we believe in building long-term partnerships with our
              clients, focusing on solutions that scale with your business and
              provide lasting value. Every project is approached with a deep
              understanding of your unique challenges and goals.
            </p>
          </motion.div>

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative modern-card p-8 md:p-10"
            >
              <div className="space-y-6">
                <h3 className="text-2xl font-semibold text-heading">
                  Our Approach
                </h3>
                <ul className="space-y-4">
                  {[
                    "User-centered design principles",
                    "Modern, scalable architecture",
                    "Agile development methodology",
                    "Continuous improvement mindset",
                  ].map((item, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                      className="flex items-start"
                    >
                      <div className="mr-3 mt-1 h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">
                          ✓
                        </span>
                      </div>
                      <span className="text-lg text-body">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-secondary/5 rounded-full blur-3xl"></div>
    </motion.section>
  );
}
