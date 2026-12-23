"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function NotFound() {
    const pathname = usePathname();
    const router = useRouter();
    const [requestedUrl, setRequestedUrl] = useState<string>('');

    useEffect(() => {
        // Set URL on client-side only to avoid hydration mismatch
        setRequestedUrl(window.location.pathname);
    }, [pathname]);

    const handleGoBack = () => {
        if (window.history.length > 2) {
            router.back();
        } else {
            router.push('/');
        }
    };

    return (
        <div className="min-h-[85vh] pt-32 pb-8 flex flex-col items-center justify-start px-4 md:px-8 relative overflow-hidden font-mono text-slate-100">

            {/* Styles adapted from Stitch */}
            <style dangerouslySetInnerHTML={{
                __html: `
        .scanlines {
            background: linear-gradient(
                to bottom,
                rgba(255,255,255,0),
                rgba(255,255,255,0) 50%,
                rgba(0,0,0,0.2) 50%,
                rgba(0,0,0,0.2)
            );
            background-size: 100% 4px;
            pointer-events: none;
        }
        .pixel-btn {
            box-shadow: 4px 4px 0px 0px #d946ef;
            transition: all 0.1s ease;
        }
        .pixel-btn:active {
            transform: translate(2px, 2px);
            box-shadow: 2px 2px 0px 0px #d946ef;
        }
        .magenta-glow {
            text-shadow: 0 0 5px #d946ef, 0 0 10px #d946ef;
        }
        .yellow-glow {
            text-shadow: 0 0 10px #f4d125, 0 0 20px #f4d125;
        }
        .terminal-corner {
            position: absolute;
            width: 8px;
            height: 8px;
            background-color: #d946ef; /* Magenta accent */
            z-index: 20;
        }
        @keyframes swing {
            0% { transform: rotate(5deg); }
            50% { transform: rotate(-5deg); }
            100% { transform: rotate(5deg); }
        }
        .string-dangle {
            transform-origin: top center;
            animation: swing 3s ease-in-out infinite;
        }
        .pixelated {
            image-rendering: pixelated;
        }
      `}} />

            {/* Decorative Overlays */}
            <div className="absolute inset-0 scanlines opacity-10 z-0 pointer-events-none"></div>

            <div className="text-center mb-0 relative z-20">
                <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter text-white yellow-glow select-none">
                    404
                </h1>
                <p className="text-slate-400 font-mono mt-2 tracking-widest uppercase text-sm md:text-base">
                    Sector Not Found
                </p>
            </div>

            <div className="w-full max-w-2xl relative mt-2">
                {/* Cat Graphic Removed */}

                {/* Terminal Corners */}
                <div className="terminal-corner top-0 left-0 bg-primary"></div>
                <div className="terminal-corner top-0 right-0 bg-primary"></div>
                <div className="terminal-corner bottom-0 left-0 bg-primary"></div>
                <div className="terminal-corner bottom-0 right-0 bg-primary"></div>

                {/* Terminal Window */}
                <div className="bg-[#050505] border-2 border-primary shadow-[4px_4px_0px_#f4d125] overflow-hidden relative z-10 w-full max-w-xl mx-auto pixel-corners">
                    {/* Terminal Header */}
                    <div className="bg-[#111] px-4 py-3 flex items-center justify-between border-b-2 border-primary">
                        <div className="flex gap-2">
                            <div className="w-3 h-3 bg-red-500 rounded-none"></div>
                            <div className="w-3 h-3 bg-primary rounded-none"></div>
                            <div className="w-3 h-3 bg-green-500 rounded-none"></div>
                        </div>
                        <div className="text-xs font-mono text-slate-500 tracking-wider">guest@YG-PORTFOLIO: /var/log/routing</div>
                        <div className="w-12"></div>
                    </div>

                    {/* Terminal Content */}
                    <div className="p-4 md:p-6 font-mono text-xs md:text-sm leading-relaxed flex flex-col justify-end min-h-[10rem]">
                        <div className="space-y-6">
                            <div className="opacity-75">
                                <span className="text-green-500 mr-2">guest@YG-PORTFOLIO:~$</span>
                                <span className="text-primary">locate {requestedUrl || 'requested_url'}</span>
                                <div className="pl-4 text-slate-400 mt-2">
                                    &gt; Searching index maps... <span className="text-red-400 font-bold">FAILED</span><br />
                                    &gt; Error 404: The requested address vanished into the digital void.
                                </div>
                            </div>
                            <div>
                                <span className="text-green-500 mr-2">guest@YG-PORTFOLIO:~$</span>
                                <span className="text-[#d946ef]">tail -n 1 /system/events.log</span>
                                <div className="pl-4 mt-2">
                                    <p className="text-slate-200">
                                        <span className="magenta-glow text-[#d946ef] font-bold">[CRITICAL]</span> A wild pixel cat chewed through the routing cables. Protocol mismatch.
                                        <span className="animate-pulse inline-block w-2.5 h-5 bg-primary ml-1 align-middle"></span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex flex-col items-center gap-4 w-full">
                    <Link
                        href="/"
                        className="pixel-btn relative inline-flex items-center justify-center px-6 md:px-8 py-3 bg-primary text-black font-bold text-sm md:text-base hover:bg-[#ffe04d] transition-colors focus:outline-none font-display tracking-widest uppercase w-full max-w-[300px] whitespace-nowrap"
                    >
                        <i className="fa-solid fa-arrow-rotate-right mr-3 text-lg group-hover:-rotate-180 transition-transform duration-500"></i>
                        [ REBOOT_TO_HOME ]
                    </Link>
                    <div className="flex items-center justify-center w-full mt-2">
                        <button
                            onClick={handleGoBack}
                            className="w-full max-w-[150px] py-2 border border-black/10 dark:border-white/10 bg-gray-100 dark:bg-[#0a0a0a] hover:bg-gray-200 dark:hover:bg-white/10 text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white text-center font-mono text-xs transition-all duration-200 flex items-center justify-center gap-2 group rounded-sm"
                        >
                            <i className="fa-solid fa-arrow-left fa-sm group-hover:-translate-x-1 transition-transform"></i>
                            go_back()
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
