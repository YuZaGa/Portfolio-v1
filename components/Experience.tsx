"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experiences } from "@/lib/experience";
import { formatDate } from "@/lib/utils";

const techIcons: Record<string, string> = {
  "Next.js": "https://cdn.simpleicons.org/nextdotjs/white",
  "Tailwind CSS": "https://cdn.simpleicons.org/tailwindcss/38B2AC",
  "TypeScript": "https://cdn.simpleicons.org/typescript/3178C6",
  "React": "https://cdn.simpleicons.org/react/61DAFB",
  "Figma": "https://cdn.simpleicons.org/figma/F24E1E",
  "Vercel": "https://cdn.simpleicons.org/vercel/white",
  "AWS": "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  "Postman": "https://cdn.simpleicons.org/postman/FF6C37",
  "Bun": "https://cdn.simpleicons.org/bun",
  "Java": "https://cdn.simpleicons.org/openjdk/white",
  "Spring Boot": "https://cdn.simpleicons.org/springboot/6DB33F",
  "SQL": "https://cdn.simpleicons.org/mysql/4479A1",
  "Docker": "https://cdn.simpleicons.org/docker/2496ED",
  "ASP.Net": "https://cdn.simpleicons.org/dotnet/512BD4",
  "C#": "https://cdn.simpleicons.org/csharp/239120",
  "SQL Server": "https://cdn.simpleicons.org/microsoftsqlserver/CC2927",
  "Redis": "https://cdn.simpleicons.org/redis/DC382D",
  "Django": "https://cdn.simpleicons.org/django/092E20",
  "Celery": "https://cdn.simpleicons.org/celery/37814A",
  "Google Calendar API": "https://cdn.simpleicons.org/googlecalendar/4285F4",
  "Razorpay API": "https://cdn.simpleicons.org/razorpay/02042B",
  "Google Cloud": "https://cdn.simpleicons.org/googlecloud/4285F4"
};

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 max-w-4xl mx-auto scroll-mt-32 w-full" id="work">
      <div className="bg-white dark:bg-[#0a0a0a] border-2 border-black dark:border-gray-600 p-6 lg:p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_#333] relative overflow-hidden rounded-sm pixel-corners">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-12 flex items-center gap-3"
        >
          <span className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
          </span>
          Experience
        </motion.h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <motion.div
                key={`${exp.company}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div
                  className={`flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 cursor-pointer transition-opacity hover:opacity-80 ${isExpanded ? 'mb-6' : ''}`}
                  onClick={() => toggleExpand(index)}
                >
                  <div className="flex items-start gap-4">
                    {/* Company Logo */}
                    {exp.websiteUrl ? (
                      <a href={exp.websiteUrl} target="_blank" rel="noopener noreferrer" className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm shrink-0 transition-transform hover:scale-105 overflow-hidden ${exp.company === 'OneAdvanced' ? 'bg-white dark:bg-white border border-gray-800' : exp.company === 'Hack For Change' ? 'bg-[#0d6efd] border-none' : 'bg-black dark:bg-black border border-gray-800'}`}>
                        {exp.company === 'OneAdvanced' ? (
                          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                            <path d="M12 2L2 22h6.5l3.5-7 3.5 7H22L12 2z" fill="url(#orange-gradient)" />
                            <defs>
                              <linearGradient id="orange-gradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#F59E0B" />
                                <stop offset="1" stopColor="#E84118" />
                              </linearGradient>
                            </defs>
                          </svg>
                        ) : exp.company === 'Hack For Change' ? (
                          <div className="flex flex-col items-center justify-center leading-[0.85] text-white">
                            <span className="text-[11px] font-bold tracking-tighter uppercase font-sans -mr-0.5">Hack<span className="text-[6px] font-serif italic font-normal text-[#ffeba5] ml-0.5 lowercase tracking-normal">for</span></span>
                            <span className="text-[11px] font-bold tracking-tighter uppercase font-sans">Change</span>
                          </div>
                        ) : exp.company === 'Independent' ? (
                          <span className="font-display font-bold text-lg text-white">Y</span>
                        ) : (
                          <span className="font-display font-bold text-lg text-white">
                            {exp.company.charAt(0)}
                          </span>
                        )}
                      </a>
                    ) : (
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm shrink-0 overflow-hidden ${exp.company === 'OneAdvanced' ? 'bg-white dark:bg-white border border-gray-800' : exp.company === 'Hack For Change' ? 'bg-[#0d6efd] border-none' : 'bg-black dark:bg-black border border-gray-800'}`}>
                        {exp.company === 'OneAdvanced' ? (
                          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8">
                            <path d="M12 2L2 22h6.5l3.5-7 3.5 7H22L12 2z" fill="url(#orange-gradient)" />
                            <defs>
                              <linearGradient id="orange-gradient" x1="12" y1="2" x2="12" y2="22" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#F59E0B" />
                                <stop offset="1" stopColor="#E84118" />
                              </linearGradient>
                            </defs>
                          </svg>
                        ) : exp.company === 'Hack For Change' ? (
                          <div className="flex flex-col items-center justify-center leading-[0.85] text-white">
                            <span className="text-[11px] font-bold tracking-tighter uppercase font-sans -mr-0.5">Hack<span className="text-[6px] font-serif italic font-normal text-[#ffeba5] ml-0.5 lowercase tracking-normal">for</span></span>
                            <span className="text-[11px] font-bold tracking-tighter uppercase font-sans">Change</span>
                          </div>
                        ) : exp.company === 'Independent' ? (
                          <span className="font-display font-bold text-lg text-white">Y</span>
                        ) : (
                          <span className="font-display font-bold text-lg text-white">
                            {exp.company.charAt(0)}
                          </span>
                        )}
                      </div>
                    )}

                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">{exp.company}</h3>

                        {/* Placeholder icons for links - can be populated with real links later */}
                        <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400">
                          {exp.websiteUrl && (
                            <a href={exp.websiteUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
                            </a>
                          )}
                          {/* <svg className="w-4 h-4 hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 5.964H5.078z" /></svg> */}
                          {exp.linkedinUrl && (
                            <a href={exp.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                            </a>
                          )}
                        </div>

                        {/* Status Badge */}
                        {exp.status && (
                          <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-medium border ${exp.status === 'Working'
                            ? 'bg-green-500/10 text-green-500 border-green-500/20'
                            : 'bg-blue-500/10 text-blue-500 border-blue-500/20'
                            }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${exp.status === 'Working' ? 'bg-green-500' : 'bg-blue-500'}`}></span>
                            {exp.status}
                          </span>
                        )}

                        {/* Chevron */}
                        <svg
                          className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          fill="none" viewBox="0 0 24 24" stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>

                      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-start sm:items-end gap-0.5 sm:gap-1 mt-1 sm:mt-0 text-left sm:text-right w-full sm:w-auto">
                    <span className="text-base sm:text-sm font-medium text-gray-500 dark:text-gray-400">
                      {formatDate(exp.startDate)} - {exp.endDate ? formatDate(exp.endDate) : "Present"}
                    </span>
                    <span className="text-base sm:text-sm text-gray-500 dark:text-gray-400">
                      {exp.location}
                    </span>
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden mt-4"
                    >
                      <div>
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3">
                          Technologies & Tools
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {exp.tech.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-transparent dark:bg-[#1a1a1a] text-gray-800 dark:text-gray-200 border border-dashed border-gray-400 dark:border-gray-600 shadow-sm"
                            >
                              {techIcons[tech] ? (
                                <img src={techIcons[tech]} alt={tech} className="w-3.5 h-3.5" />
                              ) : (
                                <span className="w-3.5 h-3.5 rounded-full bg-gray-500 flex items-center justify-center text-[8px] text-white">
                                  {tech.charAt(0)}
                                </span>
                              )}
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-[15px] leading-relaxed">
                          {exp.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <span className="mt-2 w-[4px] h-[4px] bg-gray-400 dark:bg-gray-500 shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,0.5)]"></span>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
