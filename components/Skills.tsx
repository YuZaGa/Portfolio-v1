"use client";

import { motion } from "framer-motion";

const skillsData = {
  coreBackend: [
    { name: "JAVA", icon: "fab fa-java", tag: "[LANGUAGE]" },
    { name: "SPRING", icon: "fas fa-leaf", tag: "[FRAMEWORK]" },
    { name: "REST APIs", icon: "fas fa-plug", tag: "[ARCHITECTURE]" },
    { name: "AUTHENTICATION", icon: "fas fa-shield-alt", tag: "[SECURITY]" },
    { name: "CACHING", icon: "fas fa-bolt", tag: "[PERFORMANCE]" },
  ],

  dataLayer: [
    { name: "POSTGRESQL", icon: "fas fa-database", tag: "[RDBMS]" },
    { name: "SQL SERVER", icon: "fas fa-server", tag: "[RDBMS]" },
    { name: "REDIS", icon: "fas fa-memory", tag: "[CACHE]" },
    { name: "QUERY OPTIMIZATION", icon: "fas fa-chart-line", tag: "[TUNING]" },
    { name: "DATA MODELING", icon: "fas fa-project-diagram", tag: "[DESIGN]" },
  ],

  infra: [
    { name: "AWS", icon: "fab fa-aws", tag: "[CLOUD]" },
    { name: "DOCKER", icon: "fab fa-docker", tag: "[CONTAINERS]" },
    { name: "LINUX", icon: "fab fa-linux", tag: "[OS]" },
    { name: "CI/CD", icon: "fas fa-code-branch", tag: "[PIPELINE]" },
    { name: "MONITORING", icon: "fas fa-heartbeat", tag: "[OBSERVABILITY]" },
  ]
};

const SkillIcon = ({ skill }: { skill: { icon?: string; iconText?: string; name?: string; tag?: string } }) => (
  <div className="flex flex-col items-center gap-2 group/icon cursor-pointer logo-glow transition-all hover:-translate-y-1">
    {skill.icon ? (
      <i className={`${skill.icon} text-4xl md:text-5xl text-gray-500 dark:text-gray-400 group-hover/icon:text-gray-900 dark:group-hover/icon:text-white transition-colors duration-300 drop-shadow-md`}></i>
    ) : (
      <div className="text-3xl md:text-4xl font-bold border-4 border-gray-500 dark:border-gray-400 group-hover/icon:border-gray-900 dark:group-hover/icon:border-white px-2 py-1 text-gray-500 dark:text-gray-400 group-hover/icon:text-gray-900 dark:group-hover/icon:text-white transition-colors duration-300 drop-shadow-md">
        {skill.iconText}
      </div>
    )}
    <span className="text-[9px] md:text-[10px] uppercase tracking-widest opacity-0 group-hover/icon:opacity-100 text-primary transition-opacity duration-300 font-sans font-bold">
      {skill.tag}
    </span>
  </div>
);

const MarqueeRow = ({ title, subtitle, items, reverse = false }: { title: string, subtitle: string, items: { icon?: string; iconText?: string; name?: string; tag?: string }[], reverse?: boolean }) => {
  // Duplicate items to ensure smooth scrolling loop without gaps
  const doubledItems = [...items, ...items, ...items, ...items];

  return (
    <div className="skill-directory relative group mb-6">
      <div className="absolute -left-2 md:-left-4 top-0 bottom-0 w-1 bg-primary/20 group-hover:bg-primary/60 transition-colors"></div>
      <div className="flex flex-col mb-3 border-b border-dashed border-primary/40 pb-2 ml-2">
        <div className="flex items-end gap-2 md:gap-3 shrink-0">
          <span className="text-[13px] md:text-xl text-primary font-bold font-display">📂 DIRECTORY:</span>
          <h2 className="text-[13px] md:text-xl text-gray-900 dark:text-white tracking-wider font-display">SYS/{title}</h2>
        </div>
        <p className="text-[10px] md:text-xs text-gray-600 dark:text-gray-400 font-sans tracking-wide mt-1 uppercase truncate">
          {'// '}{subtitle}
        </p>
      </div>
      <div className="marquee-container w-full overflow-hidden relative py-5 bg-gray-100/60 dark:bg-black/60 border-y border-primary/20 mask-edges">
        <div className={`flex whitespace-nowrap ${reverse ? 'animate-[marquee-reverse_30s_linear_infinite]' : 'animate-[marquee_30s_linear_infinite]'} hover:[animation-play-state:paused]`}>
          <div className="flex items-center gap-12 md:gap-16 px-8">
            {doubledItems.map((skill, i) => (
              <SkillIcon key={`${skill.name}-${i}`} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Skills() {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto relative font-mono selection:bg-pink-500 selection:text-white">
      <style dangerouslySetInnerHTML={{
        __html: `
        .pixel-corners-window {
          clip-path: polygon(
             0px 4px, 4px 4px, 4px 0px, 
             calc(100% - 4px) 0px, calc(100% - 4px) 4px, 100% 4px,
             100% calc(100% - 4px), calc(100% - 4px) calc(100% - 4px), calc(100% - 4px) 100%,
             4px 100%, 4px calc(100% - 4px), 0px calc(100% - 4px)
          );
        }
        .mask-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
        @keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } }
        @keyframes marquee-reverse { 0% { transform: translateX(-50%); } 100% { transform: translateX(0%); } }
      `}} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full bg-[#f8f9fa] dark:bg-[#050505] border-2 border-primary shadow-[4px_4px_0_0_#FBBF24] flex flex-col relative pixel-corners-window"
      >
        {/* Accent Corner */}
        <div className="absolute top-0 right-0 w-8 h-8 bg-pink-500" style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)', zIndex: 30 }}></div>

        {/* Window Title Bar */}
        <div className="bg-[#e9ecef] dark:bg-[#1a1a1a] px-3 py-1.5 flex items-center justify-between border-b-2 border-primary select-none h-10 md:h-12">
          <div className="flex items-center gap-2 pl-2">
            <i className="fas fa-server text-primary text-lg"></i>
            <span className="text-xs md:text-base tracking-widest font-bold text-gray-900 dark:text-white font-display mt-0.5">BACKEND_SYS_ARCHITECT.EXE</span>
          </div>
          <div className="flex gap-2 pr-4 relative z-40">
            <button className="w-5 h-5 md:w-6 md:h-6 bg-[#e9ecef] dark:bg-[#1a1a1a] border-2 border-t-white dark:border-t-gray-300 border-l-white dark:border-l-gray-300 border-b-gray-400 dark:border-b-black border-r-gray-400 dark:border-r-black hover:bg-gray-200 dark:hover:bg-gray-800 flex items-end justify-center pb-1.5">
              <div className="w-2 md:w-3 h-[2px] bg-gray-600 dark:bg-white"></div>
            </button>
            <button className="w-5 h-5 md:w-6 md:h-6 bg-[#e9ecef] dark:bg-[#1a1a1a] border-2 border-t-white dark:border-t-gray-300 border-l-white dark:border-l-gray-300 border-b-gray-400 dark:border-b-black border-r-gray-400 dark:border-r-black hover:bg-gray-200 dark:hover:bg-gray-800 flex items-center justify-center">
              <div className="w-2 md:w-3 h-2 md:h-3 border-2 border-gray-600 dark:border-white border-t-[2px] md:border-t-[3px]"></div>
            </button>
            <button className="w-5 h-5 md:w-6 md:h-6 bg-[#e9ecef] dark:bg-[#1a1a1a] border-2 border-t-white dark:border-t-gray-300 border-l-white dark:border-l-gray-300 border-b-gray-400 dark:border-b-black border-r-gray-400 dark:border-r-black hover:bg-red-200 dark:hover:bg-red-900 flex items-center justify-center">
              <span className="text-lg md:text-xl leading-none text-gray-600 dark:text-white font-bold mb-0.5">×</span>
            </button>
          </div>
        </div>

        {/* Console Content */}
        <div className="p-4 md:p-8 space-y-6 bg-white/95 dark:bg-black/95 text-sm md:text-base relative overflow-hidden">
          {/* Professional Header */}
          <div className="mb-6 border-l-2 border-primary/50 pl-4 py-2">
            <h3 className="text-primary font-display font-bold text-lg md:text-2xl tracking-wide uppercase">Backend Engineer</h3>
            <p className="text-gray-800 dark:text-gray-300 text-xs md:text-sm font-sans font-medium tracking-wide mt-1">
              Distributed Systems <span className="text-primary mx-2">•</span> API Architecture <span className="text-primary mx-2">•</span> System Reliability
            </p>
            <div className="mt-4 text-[10px] md:text-xs text-gray-500 font-mono space-y-1 flex flex-col">
              <p>&gt; Initializing systems... <span className="text-green-600 dark:text-green-400">[OK]</span></p>
              <p>&gt; Loading architecture patterns... <span className="text-green-600 dark:text-green-400">[OK]</span></p>
              <p>&gt; Verifying production readiness... <span className="text-green-600 dark:text-green-400">[OK]</span></p>
            </div>
          </div>

          <div className="py-2 space-y-6 md:space-y-4">
            <MarqueeRow
              title="BACKEND"
              subtitle="Production APIs • Authentication Workflows • Microservices"
              items={skillsData.coreBackend}
            />
            <MarqueeRow
              title="DATA_LAYER"
              subtitle="Query Optimization • Relational & NoSQL • Caching Strategies"
              items={skillsData.dataLayer}
              reverse={true}
            />
            <MarqueeRow
              title="DEVOPS"
              subtitle="Cloud Services • Containerization • CI/CD Pipelines"
              items={skillsData.infra}
            />
          </div>

          <div className="mt-6 pt-4 border-t-2 border-dashed border-gray-300 dark:border-gray-800">
            <div className="flex flex-col gap-3">
              <p className="text-base md:text-lg font-display flex items-center flex-wrap">
                <span className="text-primary whitespace-nowrap">root@system:~#</span>
                <span className="text-gray-900 dark:text-white ml-2 whitespace-nowrap">echo &quot;I love cats&quot;</span>
                <span className="animate-pulse bg-primary w-2.5 h-4 md:h-5 inline-block ml-1 opacity-80 shrink-0"></span>
              </p>
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-primary text-black px-4 py-1.5 flex justify-between items-center text-[10px] md:text-xs font-bold border-t border-black uppercase tracking-wider">
          <span>STATUS: PRODUCTION_READY</span>
          <span>UPTIME: 99.99%</span>
        </div>
      </motion.div>
    </section>
  );
}
