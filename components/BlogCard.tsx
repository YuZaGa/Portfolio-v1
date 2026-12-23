"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt: string;
  summary?: string;
  date: string;
  tags: string[];
  readingTime: number;
  featured?: boolean;
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  summary,
  date,
  tags,
  readingTime,
  featured = false,
}: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative group transition-all hover:-translate-y-1"
    >
      {featured && (
        <div className="absolute -top-3 -right-3 px-2 py-1 bg-pink-500 text-white text-[10px] uppercase font-bold tracking-[0.15em] pixel-corners border-2 border-white dark:border-surface-dark z-20 font-mono">
          Featured
        </div>
      )}
      <Link href={`/blog/${slug}`} className={`block h-full p-6 flex flex-col border pixel-corners ${featured ? "border-primary shadow-pixel-light dark:shadow-pixel bg-gradient-to-b from-white/[0.04] to-surface-light dark:from-white/[0.04] dark:to-surface-dark" : "border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark group-hover:shadow-pixel-light dark:group-hover:shadow-pixel"}`}>
        <div className="flex items-center gap-3 mb-4">
          {tags.slice(0, 1).map((tag) => (
            <span key={tag} className="px-2.5 py-0.5 bg-primary text-black text-[11px] uppercase font-bold tracking-wider font-mono">
              {tag}
            </span>
          ))}
          <span className="text-xs font-medium tracking-wide text-gray-500 dark:text-gray-400 font-mono">{formatDate(date)}</span>
        </div>

        <h3 className={`font-mono font-semibold leading-snug tracking-tight text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors ${featured ? "text-xl md:text-[22px] md:min-h-[5.5em] lg:min-h-[4.125em]" : "text-lg md:text-xl md:min-h-[5.5em]"}`}>
          {title}
        </h3>

        <p className={`font-sans text-sm leading-relaxed text-gray-600 dark:text-gray-300 mb-6 flex-grow ${featured ? "" : "line-clamp-3"}`}>
          {summary || excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-dashed border-border-light dark:border-border-dark">
          <span className="text-xs font-medium tracking-wide text-gray-500 dark:text-gray-400 font-mono uppercase">{readingTime} min read</span>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
