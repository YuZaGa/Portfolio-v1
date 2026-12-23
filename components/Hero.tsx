"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 relative px-4 max-w-4xl w-full mx-auto flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full relative z-20"
      >
        {/* Main Terminal Body */}
        <div className="flex flex-col">
          <div className="w-full">
            <div className="bg-white dark:bg-[#0a0a0a] border-2 border-black dark:border-gray-600 p-6 lg:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_#333] relative overflow-hidden rounded-sm pixel-corners">

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
              <h1
                className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6 tracking-tight relative z-10"
                style={{ textShadow: "4px 4px 0px var(--primary)" }}
              >
                Yumn Gauhar
              </h1>
              <h2 className="text-lg lg:text-2xl font-bold text-gray-800 dark:text-white mb-8 border-b-4 border-primary inline-block pb-2 font-mono relative z-10">
                &gt; Software Engineer | Backend
              </h2>

              <div className="space-y-4 text-gray-700 dark:text-gray-300 font-mono text-base lg:text-lg leading-relaxed mb-10 max-w-4xl relative z-10">
                <p>
                  Building robust backend systems with{' '}
                  <span className="bg-gray-200 dark:bg-gray-800 px-2 py-0.5 text-primary font-bold">Java</span>,{' '}
                  <span className="bg-gray-200 dark:bg-gray-800 px-2 py-0.5 text-pink-500 font-bold">Spring Boot</span>, and{' '}
                  <span className="bg-gray-200 dark:bg-gray-800 px-2 py-0.5 text-primary font-bold">REST APIs</span>.
                </p>
                <p>
                  Passionate about scalable, maintainable, and performant solutions.
                  Currently building the next generation of web experiences.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mb-10 relative z-10">
                <span className="px-3 py-1.5 text-xs lg:text-sm border-2 border-black dark:border-gray-500 text-black dark:text-gray-300 font-bold uppercase hover:bg-black hover:text-white dark:hover:bg-gray-700 transition-colors cursor-crosshair">Java</span>
                <span className="px-3 py-1.5 text-xs lg:text-sm border-2 border-black dark:border-gray-500 text-black dark:text-gray-300 font-bold uppercase hover:bg-black hover:text-white dark:hover:bg-gray-700 transition-colors cursor-crosshair">Spring Boot</span>
                <span className="px-3 py-1.5 text-xs lg:text-sm border-2 border-black dark:border-gray-500 text-black dark:text-gray-300 font-bold uppercase hover:bg-black hover:text-white dark:hover:bg-gray-700 transition-colors cursor-crosshair">React</span>
                <span className="px-3 py-1.5 text-xs lg:text-sm border-2 border-black dark:border-gray-500 text-black dark:text-gray-300 font-bold uppercase hover:bg-black hover:text-white dark:hover:bg-gray-700 transition-colors cursor-crosshair">Next.js</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-2 relative z-10">
                {/* Resume download removed for the open-source release.
                    Drop your PDF in /public and restore the <a href="/resume.pdf"> link here. */}
                <span
                  aria-disabled="true"
                  title="Resume link removed in this release"
                  className="bg-primary text-black px-6 py-3 font-display text-xs md:text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-black group flex items-center justify-center gap-3 pixel-corners opacity-70 cursor-not-allowed"
                >
                  <i className="fa-solid fa-download text-lg"></i>
                  DOWNLOAD RESUME
                </span>
                <Link
                  href="/contact"
                  className="bg-pink-500 hover:bg-pink-400 text-white px-6 py-3 font-display text-xs md:text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transform active:translate-y-1 transition-all border-2 border-black flex items-center justify-center gap-3 pixel-corners"
                >
                  <i className="fa-solid fa-envelope text-lg"></i>
                  GET IN TOUCH
                </Link>
              </div>

              <div className="absolute bottom-4 right-6 text-xs text-gray-400 font-mono opacity-50">
                v0.1.0 // STABLE
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mt-8">
            <Link
              href="/projects"
              className="md:col-span-3 bg-white dark:bg-[#1a1a1a] p-5 border-l-4 border-primary shadow-sm flex items-center justify-between group cursor-pointer hover:bg-gray-50 dark:hover:bg-[#222] transition-colors pixel-corners"
            >
              <div className="flex flex-col">
                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1 font-mono">PORTFOLIO_UPDATE:</span>
                <span className="font-mono text-sm text-black dark:text-gray-300 group-hover:text-primary transition-colors">
                  feat(ui): integrated oneko cat companion
                </span>
              </div>
              {/*<i className="fa-solid fa-arrow-right text-gray-400 group-hover:text-primary transition-colors"></i>*/}
            </Link>

            <div className="md:col-span-3 bg-surface-light dark:bg-[#1a1a1a] border-2 border-border-light dark:border-border-dark p-4 flex items-center justify-between group pixel-corners space-x-4">
              <span className="text-pink-500 font-display text-[10px] sm:text-xs">SOCIAL_NET</span>
              <div className="flex gap-2 sm:gap-4 flex-wrap justify-end">
                <a
                  href="https://github.com/YuZaGa"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="relative block w-10 h-10 sm:w-12 sm:h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[3px_3px_0_0_#FBBF24] sm:shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#FBBF24] sm:hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group/icon"
                >
                  <i className="fa-brands fa-github text-xl sm:text-2xl text-gray-900 dark:text-white group-hover/icon:text-primary transition-colors"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/yumn-gauhar/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="relative block w-10 h-10 sm:w-12 sm:h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[3px_3px_0_0_#FBBF24] sm:shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#FBBF24] sm:hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group/icon"
                >
                  <i className="fa-brands fa-linkedin-in text-lg sm:text-xl text-gray-900 dark:text-white group-hover/icon:text-primary transition-colors"></i>
                </a>
                <a
                  href="https://x.com/CodiestCat"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="relative block w-10 h-10 sm:w-12 sm:h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[3px_3px_0_0_#FBBF24] sm:shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#FBBF24] sm:hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group/icon"
                >
                  <i className="fa-brands fa-twitter text-lg sm:text-xl text-gray-900 dark:text-white group-hover/icon:text-primary transition-colors"></i>
                </a>
                <a
                  href="mailto:yumangr@gmail.com"
                  aria-label="Email"
                  className="relative block w-10 h-10 sm:w-12 sm:h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[3px_3px_0_0_#FBBF24] sm:shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#FBBF24] sm:hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group/icon"
                >
                  <i className="fa-solid fa-envelope text-lg sm:text-xl text-gray-900 dark:text-white group-hover/icon:text-primary transition-colors"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
