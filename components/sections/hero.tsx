"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ValuePropositions from "@/components/sections/value-propositions";
import { Dialog, DialogTrigger, DialogContent } from "@/components/ui/dialog";
import StartProjectForm from "@/components/start-project-form";

export default function Hero() {
  return (
    <section className="pt-32 pb-12 md:pt-56 md:pb-24 overflow-hidden relative">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8 md:space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 max-w-full sm:max-w-4xl px-2"
          >
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-center text-heading">
              We Build Custom <span className="text-primary">Websites</span>
              <br />& Professional Solutions
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-body mt-6 max-w-3xl mx-auto">
              Fast, reliable, and tailored solutions built around your business
              goals. Trusted by startups, developers, and small business
              founders.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full max-w-xs sm:max-w-none justify-center"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="lg"
                  className="modern-button group w-full sm:w-auto"
                >
                  Start Your Project
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <StartProjectForm />
              </DialogContent>
            </Dialog>

            <Link href="/projects" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="outline"
                className="modern-button-outline group w-full sm:w-auto"
              >
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </Link>
          </motion.div>

          <div className="relative w-full max-w-5xl mt-12 md:mt-20">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="relative modern-card p-8 md:p-12"
            >
              <ValuePropositions />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle decorative elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-secondary/5 rounded-full blur-3xl"></div>
    </section>
  );
}
