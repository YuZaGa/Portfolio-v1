"use client";

import { motion } from "framer-motion";
import { projects, featuredProjects } from "@/lib/projects";
import Link from "next/link";

const gradients = [
  "from-pink-500 via-purple-600 to-indigo-800",
  "from-emerald-800 to-teal-600",
  "from-gray-900 via-indigo-900 to-purple-900",
  "from-blue-600 to-indigo-900",
];

interface ProjectsProps {
  featured?: boolean;
}

export default function Projects({ featured = false }: ProjectsProps) {
  const displayProjects = featured ? featuredProjects : projects;
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <div className="mb-12 border-b border-border-light dark:border-border-dark pb-4 flex items-baseline justify-between">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-2xl md:text-3xl font-bold font-display text-gray-900 dark:text-white"
        >
          {featured ? "Featured Projects" : "All Projects"}
        </motion.h2>
        {featured && (
          <Link href="/projects" className="text-sm font-mono text-primary hover:text-yellow-400 transition-colors uppercase tracking-wider font-bold">
            View All {">"}
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {displayProjects.map((project, index) => {
          const gradient = gradients[index % gradients.length];
          return (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white dark:bg-surface-dark border border-border-light dark:border-border-dark pixel-corners transition-all hover:-translate-y-1 hover:shadow-pixel-light dark:hover:shadow-pixel flex flex-col h-full overflow-hidden"
            >
              {/* Image Preview Box */}
              <div className="relative w-full aspect-video overflow-hidden bg-zinc-950 border-b border-border-light dark:border-border-dark shrink-0">
                {project.coverImage ? (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                    <span className="font-display font-bold text-2xl text-white/50">{project.title}</span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  {/* Tech Badges */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-3">
                    {project.tech.map((tech, i) => (
                      <span
                        key={tech}
                        className={`px-2 py-0.5 text-xs font-mono font-bold text-black border-b-2 border-r-2 ${
                          i % 2 === 0 ? "bg-primary border-yellow-700" : "bg-pink-400 border-pink-700"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-2 font-display tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Footer Categories and Action Links */}
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.category.map((cat) => (
                      <span
                        key={cat}
                        className="px-2 py-1 bg-gray-100 dark:bg-accent-dark text-[10px] uppercase font-bold text-gray-600 dark:text-gray-300 rounded border border-gray-200 dark:border-gray-700"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center border-t border-border-light dark:border-border-dark pt-3">
                    <div className="flex flex-wrap items-center gap-4 text-gray-500 dark:text-gray-400 text-sm font-medium">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                          </svg>
                          Website
                        </a>
                      )}
                      {project.blogUrl && (
                        <Link
                          href={`${project.blogUrl}`}
                          className="hover:text-primary transition-colors flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                          </svg>
                          Blog
                        </Link>
                      )}
                      {project.npmUrl && (
                        <a
                          href={project.npmUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z"/>
                          </svg>
                          npm
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-primary transition-colors flex items-center gap-1"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                          </svg>
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
