"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 mx-auto w-[calc(100%-2rem)] max-w-5xl z-40 bg-surface-light dark:bg-[#050505] border-2 border-primary/80 dark:border-primary shadow-[4px_4px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_#141414] transition-colors duration-300 pixel-corners flex items-center justify-between px-4 lg:px-6 h-16 md:h-20">

        <div className="flex items-center gap-8 lg:gap-12">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 cursor-pointer block">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-[#0a0a0a] text-black dark:text-white flex items-center justify-center font-display text-xl md:text-2xl font-bold border-[3px] border-black dark:border-white shadow-[4px_4px_0px_#FFD700] hover:translate-y-[2px] hover:translate-x-[2px] transition-transform hover:shadow-[2px_2px_0px_#FFD700]">
              YG
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className="group flex items-center gap-1.5 font-display text-xs md:text-sm lg:text-base text-gray-800 dark:text-white hover:text-primary transition-colors font-bold"
                >
                  <span className={`text-primary transition-opacity duration-200 ${isActive ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-100'}`}>&gt;</span>
                  <span className="tracking-normal uppercase">{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 md:gap-4">

          <button
            onClick={() => {
              if (typeof window !== 'undefined') {
                window.dispatchEvent(new Event('toggle-oneko'));
              }
            }}
            className="flex w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-[#0a0a0a] border-[3px] border-black dark:border-white text-black dark:text-white font-display text-lg md:text-xl px-0 py-0 shadow-[4px_4px_0px_#FFD700] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-900 group"
            aria-label="Toggle Neko Settings"
            title="Summon Neko"
          >
            <i className="fa-solid fa-cat"></i>
          </button>

          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-[#0a0a0a] border-[3px] border-black dark:border-white text-black dark:text-white font-display text-lg md:text-xl px-0 py-0 shadow-[4px_4px_0px_#FFD700] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-900"
            aria-label="Toggle theme"
          >
            {mounted && theme === 'dark' ? (
              <i className="fa-solid fa-sun"></i>
            ) : (
              <i className="fa-solid fa-moon"></i>
            )}
          </button>

          {/* Hamburger Menu (Mobile) */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden flex w-10 h-10 bg-white dark:bg-[#0a0a0a] border-[3px] border-black dark:border-white text-black dark:text-white font-display text-lg px-0 py-0 shadow-[4px_4px_0px_#FFD700] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-900"
            aria-label="Toggle mobile menu"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </nav>

      {/* Mobile Dialog */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="w-full max-w-sm relative bg-surface-light dark:bg-black border-2 border-primary shadow-[4px_4px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_#141414] pixel-corners overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#0a0a0a]">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white dark:bg-[#0a0a0a] text-black dark:text-white flex items-center justify-center font-display text-xl md:text-2xl font-bold border-[3px] border-black dark:border-white shadow-[4px_4px_0px_#FFD700]">
                  YG
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-red-500 transition-colors duration-200 text-gray-500 dark:text-gray-400"
                  >
                    <i className="fa-solid fa-xmark text-3xl"></i>
                  </button>
                </div>
              </div>

              <div className="p-6 pb-8 bg-white dark:bg-black relative">
                {/* Subtle terminal scanline effect overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] z-0 pointer-events-none bg-[length:100%_4px] opacity-20 dark:opacity-40"></div>

                <nav className="relative z-10 flex flex-col gap-3">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="group block"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`${isActive ? 'opacity-100 text-primary' : 'opacity-0 text-gray-400 dark:text-gray-600'} font-bold text-xl group-hover:opacity-100 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200`}>&gt;</span>
                          <div className={`w-full px-4 py-3 font-display text-xl uppercase tracking-widest transition-all duration-200 ${isActive ? 'bg-primary text-black shadow-[4px_4px_0px_#333] border border-transparent' : 'text-gray-800 dark:text-white border border-transparent group-hover:border-primary group-hover:text-primary'}`}>
                            {link.name}{isActive && '_'}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </nav>

                <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-4 flex justify-between text-[10px] font-mono text-gray-500">
                  <span className="animate-pulse">SYSTEM STATUS: ONLINE</span>
                  <span>V.1.0.4</span>
                </div>
              </div>

              <div className="h-1 w-full bg-gray-200 dark:bg-gray-900 absolute bottom-0">
                <div className="h-full bg-primary w-2/3 shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
