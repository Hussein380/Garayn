"use client";

import {
  CheckCircle2,
  MessageSquare,
  Code2,
  HeartHandshake,
} from "lucide-react";
import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      title: "Share your idea",
      description:
        "Tell us about your project, goals, and requirements. We'll discuss your vision and how we can help bring it to life.",
      icon: <MessageSquare className="h-8 w-8 text-primary-foreground" />,
    },
    {
      title: "We design & build",
      description:
        "Our team creates a tailored solution using modern technologies and best practices, keeping you involved throughout the process.",
      icon: <Code2 className="h-8 w-8 text-primary-foreground" />,
    },
    {
      title: "You get the solution",
      description:
        "We deliver a polished, tested product that meets your requirements and is ready to drive results for your business.",
      icon: <CheckCircle2 className="h-8 w-8 text-primary-foreground" />,
    },
    {
      title: "Ongoing support",
      description:
        "Our relationship doesn't end at launch. We provide continued support, maintenance, and improvements as your needs evolve.",
      icon: <HeartHandshake className="h-8 w-8 text-primary-foreground" />,
    },
  ];

  return (
    <section id="how-it-works" className="section-padding relative">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-heading">
            How It Works
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-body">
            Our streamlined process ensures a smooth journey from concept to
            completion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="modern-card p-6 h-full">
                <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center mx-auto mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-semibold text-heading mb-4">
                  {step.title}
                </h3>
                <p className="text-body">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-secondary/5 rounded-full blur-3xl"></div>
    </section>
  );
}
