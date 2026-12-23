"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
    error,
}: {
    error: Error & { digest?: string };
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-[85vh] flex flex-col items-center justify-start pt-32 pb-8 px-4 md:px-8 relative overflow-hidden font-display text-slate-900 dark:text-slate-100">
            {/* Styles adapted from 404 and Stitch */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .bento-card {
                    border: 1px solid rgba(0,0,0,0.1);
                    transition: all 0.2s ease;
                }
                .dark .bento-card {
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .bento-card:hover {
                    border-color: #f4d125 !important;
                    box-shadow: 0 0 15px rgba(244, 209, 37, 0.2);
                }
                .scanline {
                    background: linear-gradient(
                        to bottom,
                        rgba(255,255,255,0),
                        rgba(255,255,255,0) 50%,
                        rgba(0,0,0,0.1) 50%,
                        rgba(0,0,0,0.1)
                    );
                    background-size: 100% 4px;
                    pointer-events: none;
                }
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: transparent;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: #333;
                    border-radius: 3px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: #555;
                }
                .pixel-shadow {
                    box-shadow: 4px 4px 0px 0px rgba(244, 209, 37, 0.4);
                }
                .pixel-btn {
                    box-shadow: 4px 4px 0px 0px #d946ef;
                    transition: all 0.1s ease;
                }
                .pixel-btn:active {
                    transform: translate(2px, 2px);
                    box-shadow: 2px 2px 0px 0px #d946ef;
                }
            `}} />

            {/* Background Grid Decoration */}
            <div
                className="absolute inset-0 z-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}
            ></div>

            <div className="relative z-10 w-full max-w-5xl flex flex-col gap-8 mx-auto">
                {/* Header Section */}
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-50 dark:bg-red-500/10 text-red-500 dark:text-red-400 text-xs font-mono mb-4">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        CRITICAL SYSTEM FAILURE
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold font-display tracking-tighter text-black dark:text-white select-none">
                        500 <span className="text-primary" style={{ textShadow: '0 0 10px #f4d125, 0 0 20px #f4d125' }}>ERROR</span>
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400 text-lg max-w-lg mx-auto font-mono text-sm md:text-base mt-2">
                        Our engineering team is currently distracted. Please stand by while we negotiate with the felines.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[minmax(180px,auto)]">

                    {/* 1. The Blueprint Card (Large Graphic) */}
                    <div className="md:col-span-8 row-span-2 bento-card bg-[#121212] rounded-xl overflow-hidden relative group">
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity group-hover:opacity-60 transition-opacity duration-500"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBMwiRshwlgUTOopKdvmu3s04ASSLLXPbJbncQuSJ7A-odDNKnQsUsEyxXIXIjFbAAYxI9huQUIaxZOUqbiV5C2Su87sWwwE3KjTtZdIFb6v6GNTEp9u2NFhcWHbaPwkVa8RPT4XQ3kEOFpzc7dWoqzsFkBK0gKdm-GT0YHhpJe9_YhJ_t1R_DeJgl6CyFJ0hkjnO6tHG5sM9FlE95GA3z2kq6pGHmHGw7BwZBXmji9AWbCPDdk5L59x53GxYY8hVH0sEGGZU7HN9gt')" }}
                        ></div>
                        {/* Overlay Mockup */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="relative bg-black/60 backdrop-blur-sm p-8 rounded-lg border border-primary/30 flex flex-col items-center gap-4 text-center max-w-md mx-4 pixel-shadow">
                                <i className="fa-solid fa-bug text-6xl text-primary animate-bounce"></i>
                                <div className="space-y-1">
                                    <h3 className="text-2xl font-bold text-white">Investigation in Progress</h3>
                                    <p className="text-slate-300 text-sm font-mono">Foreman Whiskers is reviewing the structural integrity of the scratching post.</p>
                                </div>
                                <div className="w-full bg-white/10 h-2 rounded-full mt-4 overflow-hidden">
                                    <div className="bg-primary h-full w-[65%]" style={{ boxShadow: '0 0 10px #f4d125' }}></div>
                                </div>
                                <div className="flex justify-between w-full text-xs font-mono text-primary mt-1">
                                    <span>INVESTIGATING...</span>
                                    <span>67%</span>
                                </div>
                            </div>
                        </div>
                        <div className="absolute top-4 left-4 bg-primary text-black text-xs font-bold px-2 py-1 uppercase tracking-widest font-mono">
                            Module: Blueprint_Alpha
                        </div>
                    </div>

                    {/* 2. Terminal Log Card */}
                    <div className="md:col-span-4 row-span-1 bento-card bg-white dark:bg-black rounded-xl p-5 font-mono text-xs md:text-sm overflow-hidden flex flex-col shadow-inner shadow-slate-200 dark:shadow-black/50">
                        <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-2 mb-2">
                            <span className="text-slate-600 dark:text-slate-500">terminal_log.txt</span>
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/20"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/20"></div>
                            </div>
                        </div>
                        <div className="text-green-600 dark:text-green-400 space-y-1 overflow-y-auto custom-scrollbar h-full opacity-90">
                            <p>&gt; System.collapse()</p>
                            <p className="text-yellow-600 dark:text-yellow-500">&gt; WARNING: Treat dispenser empty</p>
                            <p>&gt; locating_treats... <span className="text-red-600 dark:text-red-500">failed</span></p>
                            <p>&gt; Stack trace: MeowException</p>
                            <p>&gt; initiating_nap_sequence()...</p>
                            {/* Display real error digest if available securely */}
                            <p>&gt; digest: {error.digest || 'unknown_error'}</p>
                            <p className="animate-pulse text-red-600 dark:text-red-500 mt-2 font-bold block">&gt; 500: SERVER_TIRED_OF_CATS</p>
                            <p className="text-slate-400 dark:text-slate-500 mt-1">&gt; _</p>
                        </div>
                    </div>

                    {/* 3. Stat Card 1 */}
                    <div className="md:col-span-2 row-span-1 bento-card bg-white dark:bg-[#121212] rounded-xl p-4 flex flex-col justify-between group">
                        <div className="flex justify-between items-start">
                            <span className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold tracking-wider font-mono">Uptime</span>
                            <i className="fa-solid fa-stopwatch text-primary text-lg"></i>
                        </div>
                        <div>
                            <div className="text-xl font-bold text-black dark:text-white group-hover:text-primary transition-colors">99.9%</div>
                            <div className="text-xs text-slate-500 font-mono">Usually...</div>
                        </div>
                    </div>

                    {/* 4. Stat Card 2 */}
                    <div className="md:col-span-2 row-span-1 bento-card bg-white dark:bg-[#121212] rounded-xl p-4 flex flex-col justify-between group">
                        <div className="flex justify-between items-start">
                            <span className="text-slate-500 dark:text-slate-400 text-xs uppercase font-bold tracking-wider font-mono">Mood</span>
                            <i className="fa-regular fa-face-frown text-primary text-lg"></i>
                        </div>
                        <div>
                            <div className="text-xl font-bold text-black dark:text-white group-hover:text-primary transition-colors">Grumpy</div>
                            <div className="text-xs text-slate-500 font-mono">Need coffee</div>
                        </div>
                    </div>

                    {/* 5. Action Card (Central CTA) */}
                    <div className="md:col-span-6 row-span-1 bento-card bg-slate-50 dark:bg-[#1a1a1a] border-primary/50 border rounded-xl p-6 flex items-center justify-between relative overflow-hidden">
                        <div className="scanline absolute inset-0 z-0 opacity-10 dark:opacity-50"></div>
                        <div className="relative z-10 flex flex-col gap-1 pr-4">
                            <h2 className="text-xl font-bold text-black dark:text-white">Critical Overload</h2>
                            <p className="text-slate-600 dark:text-slate-400 text-sm font-mono">Escape the chaos and return to safety.</p>
                        </div>
                        <Link
                            href="/"
                            className="relative z-10 pixel-btn inline-flex items-center justify-center px-6 py-3 bg-primary text-black font-bold text-sm hover:bg-white dark:hover:bg-[#ffe04d] transition-colors focus:outline-none tracking-widest uppercase whitespace-nowrap self-center"
                        >
                            <i className="fa-solid fa-arrow-rotate-right mr-3 text-lg group-hover:-rotate-180 transition-transform duration-500"></i>
                            [ REBOOT_HOME ]
                        </Link>
                    </div>

                    {/* 6 & 7. Error Details & Try Again Card */}
                    <div className="md:col-span-6 row-span-1 bento-card bg-[#121212] rounded-xl overflow-hidden relative flex flex-col sm:flex-row shadow-inner shadow-black/50">
                        <img
                            alt="Abstract colorful neon lights representing glitched data"
                            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZZsH30kymzrHmeGtmsBn8OvoruwO3Jh0-j7EdiZFASHsV1RA-ujjOGKw3lGcb4kVntLWSTPa6WHKV1LVfeqr4M9xDuJguw0Kkz8umv0qF11-6zPCAUYJIRAXQwwm_AKWR9uQ3p_nfGyGhawig5LhMKe4C5wnTznBt7V4kLiwV_eZp_4stCrmysQ7OSSpq02WGkKJPq3jm63gO6G3h0eQ4eXcwW4RQh6R9rM65BFszlJ9vRYGEkOLhhwvxNnXpZ9zrH4yEYkEmxuAP"
                        />
                        <div className="relative z-10 flex-grow p-6 flex flex-col justify-center gap-2 bg-gradient-to-r from-black/90 to-black/30">
                            <div className="flex items-center gap-2">
                                <i className="fa-solid fa-triangle-exclamation text-red-500"></i>
                                <span className="font-bold text-white text-sm">Exception Caught</span>
                            </div>
                            <p className="text-red-400 font-mono text-xs line-clamp-2" title={error.message}>
                                {error.message || "An unexpected error occurred in the system application."}
                            </p>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
