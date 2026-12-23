

import { Metadata } from 'next';
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
    title: 'About | YG Portfolio',
    description: 'Learn more about Yumn Gauhar, full stack engineer and AI enthusiast.',
    openGraph: {
        title: 'About | YG Portfolio',
        description: 'Learn more about Yumn Gauhar, full stack engineer and AI enthusiast.',
        url: '/about',
        type: 'website',
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'About Yumn Gauhar',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'About | YG Portfolio',
        description: 'Learn more about Yumn Gauhar, full stack engineer and AI enthusiast.',
        images: ['/og-image.png'],
    },
};

export default function About() {
    return (
        <section className="w-full flex flex-col items-center pt-32 pb-8 md:pt-40 min-h-screen relative overflow-hidden text-slate-900 dark:text-slate-100">
            {/* Styles adapted from Stitch Bento Layout */}
            <style dangerouslySetInnerHTML={{
                __html: `
                .bento-card {
                    transition: all 0.2s ease;
                }
                .bento-card:hover {
                    box-shadow: 0 0 15px rgba(244, 209, 37, 0.2);
                }
                .pixel-corner {
                    position: absolute;
                    width: 8px;
                    height: 8px;
                    background-color: #FFD700;
                    z-index: 10;
                }
                .corner-tl { top: -1px; left: -1px; }
                .corner-tr { top: -1px; right: -1px; }
                .corner-bl { bottom: -1px; left: -1px; }
                .corner-br { bottom: -1px; right: -1px; }
                
                .scanlines {
                    background: linear-gradient(
                        to bottom,
                        rgba(255,255,255,0),
                        rgba(255,255,255,0) 50%,
                        rgba(0,0,0,0.1) 50%,
                        rgba(0,0,0,0.1)
                    );
                    background-size: 100% 4px;
                    position: absolute;
                    top: 0; left: 0; right: 0; bottom: 0;
                    pointer-events: none;
                    z-index: 20;
                    opacity: 0.2;
                }
            `}} />

            <div className="w-[calc(100%-2rem)] max-w-5xl mx-auto px-4 lg:px-6 relative z-10">

                {/* Header Section */}
                <div className="mb-8 flex flex-col justify-start">
                    <h1 className="text-4xl md:text-6xl font-bold mb-2 tracking-tighter text-black dark:text-white uppercase font-display text-left">
                        About Me<span className="text-primary">.</span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-mono text-sm uppercase text-left">{"///"} SYSTEM_ID: YUMN_DEV_V1.0 {"//"} INITIALIZING...</p>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6 auto-rows-min">

                    {/* 1. Profile Card (Large, spans 2 cols, 2 rows) */}
                    <div className="col-span-1 md:col-span-2 row-span-2 relative group">
                        <div className="absolute inset-0 bg-primary translate-x-1 translate-y-1 rounded-lg"></div>
                        <div className="relative h-full bg-white dark:bg-[#121212] border-2 border-primary rounded-lg p-6 flex flex-col justify-between overflow-hidden bento-card">
                            <div className="pixel-corner corner-tl"></div>
                            <div className="pixel-corner corner-tr"></div>
                            <div className="pixel-corner corner-bl"></div>
                            <div className="pixel-corner corner-br"></div>

                            <div className="scanlines"></div>
                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="bg-slate-100 dark:bg-black/50 backdrop-blur px-3 py-1 rounded border border-primary/50 text-xs font-mono text-slate-800 dark:text-primary flex items-center gap-2 font-bold">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
                                        STATUS: AVAILABLE
                                    </div>
                                    <i className="fa-solid fa-gamepad text-primary opacity-50 text-2xl"></i>
                                </div>
                                <div className="mt-6 md:mt-auto flex flex-col md:flex-row items-center md:items-start gap-6">
                                    <div className="w-32 h-32 md:w-36 md:h-36 shrink-0 border-4 border-primary shadow-[0_0_10px_rgba(255,215,0,0.5)] rounded overflow-hidden bg-white dark:bg-black relative">
                                        <Image
                                            src="https://avatars.githubusercontent.com/u/53070244?v=4"
                                            alt="Developer Portrait"
                                            fill
                                            className="object-cover object-top"
                                            unoptimized={true}
                                        />
                                    </div>
                                    <div className="flex flex-col text-center md:text-left flex-1 min-w-0">
                                        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black dark:text-white mb-2 font-display break-words overflow-wrap-anywhere">YUZAGA</h2>
                                        <p className="text-primary font-mono text-sm md:text-md lg:text-lg mb-3 font-bold break-words">&lt;SOFTWARE_ENGINEER /&gt;</p>
                                        <p className="text-slate-600 dark:text-slate-400 text-sm max-w-sm mx-auto md:mx-0">
                                            Hey 👋 I&apos;m currently working as an independent software engineer, helping founders and small teams build scalable web applications and AI-powered tools. I focus on shipping clean, production-ready systems and continuously refining my craft through hands-on experimentation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. Bio Card "WHO AM I?" (Spans 2 cols, 1 row) */}
                    <div className="col-span-1 md:col-span-2 relative group">
                        <div className="absolute inset-0 bg-primary translate-x-1 translate-y-1 rounded-lg"></div>
                        <div className="relative h-full bg-white dark:bg-[#121212] border-2 border-primary rounded-lg p-6 flex flex-col justify-center bento-card">
                            <div className="pixel-corner corner-tl"></div>
                            <div className="pixel-corner corner-br"></div>

                            <div className="flex items-center gap-2 mb-3">
                                <i className="fa-solid fa-fire text-primary text-xl"></i>
                                <h3 className="text-xl font-bold text-black dark:text-white uppercase tracking-wider font-display">My Passion</h3>
                            </div>
                            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                                I love creating. Whether it&apos;s building products, developing websites, creating <span className="text-black dark:text-white font-bold border-b-2 border-primary">custom ROMs</span>, automating home devices or solving technical puzzles, I&apos;m driven by the process of bringing ideas to life. In my spare time, I contribute to <span className="text-black dark:text-white font-bold border-b-2 border-primary">open source</span>, work with React/TypeScript, and dive into random stuff.
                            </p>
                        </div>
                    </div>

                    {/* 3. Cat Card (Spans 1 col) */}
                    <div className="col-span-1 relative group">
                        <div className="absolute inset-0 bg-[#d946ef] translate-x-1 translate-y-1 rounded-lg"></div>
                        <div className="relative h-full bg-white dark:bg-[#121212] border-2 border-[#d946ef] rounded-lg p-4 flex flex-col items-center justify-center text-center bento-card overflow-hidden">
                            <div className="absolute top-0 right-0 w-8 h-8 bg-[#d946ef]"></div>
                            <div className="absolute bottom-0 left-0 w-8 h-8 bg-[#d946ef]"></div>
                            <h4 className="font-bold text-sm tracking-widest text-[#d946ef] mb-3 z-10 bg-white/80 dark:bg-black/80 px-2 py-1 rounded">I LOVE CATSSSSS 💓</h4>
                            <div className="w-full aspect-square relative rounded overflow-hidden shadow-inner border border-[#d946ef]/30 z-10">
                                <img src="https://cataas.com/cat/gif" alt="Cute Cat" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>

                    {/* 4. Origin Card (Spans 1 col) */}
                    <div className="col-span-1 relative group">
                        <div className="absolute inset-0 bg-primary translate-x-1 translate-y-1 rounded-lg"></div>
                        <div className="relative h-full bg-white dark:bg-[#121212] border-2 border-primary rounded-lg p-5 flex flex-col bento-card">
                            <div className="pixel-corner corner-tr"></div>
                            <div className="pixel-corner corner-bl"></div>

                            <div className="flex items-center gap-2 mb-4 text-primary">
                                <i className="fa-solid fa-map-location-dot"></i>
                                <h4 className="font-bold text-sm tracking-wider">ORIGIN</h4>
                            </div>

                            <div className="space-y-4 flex-grow flex flex-col">
                                <div>
                                    <p className="text-black dark:text-white font-bold text-sm">Born In</p>
                                    <p className="text-slate-500 text-md">Patna, India</p>
                                    <p className="text-primary text-xs mt-1 font-mono uppercase">Started Early</p>
                                </div>
                                <div className="w-full h-px bg-slate-200 dark:bg-white/10 my-auto"></div>
                                <div>
                                    <p className="text-black dark:text-white font-bold text-md">B.Tech. Comp Sci</p>
                                    <p className="text-slate-500 text-md">Sikkim Manipal Institute of Technology</p>
                                    <p className="text-primary text-xs mt-1 font-mono uppercase">Graduated</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 5. Versatility Card (Spans 4 cols) */}
                    <div className="col-span-1 md:col-span-4 lg:col-span-4 relative group">
                        <div className="absolute inset-0 bg-primary translate-x-1 translate-y-1 rounded-lg"></div>
                        <div className="relative h-full bg-white dark:bg-[#121212] border-2 border-primary rounded-lg p-6 flex flex-col justify-center overflow-hidden bento-card">
                            <div className="absolute right-0 top-0 p-4 opacity-5 dark:opacity-10 pointer-events-none">
                                <i className="fa-solid fa-code-branch text-9xl text-slate-800 dark:text-white"></i>
                            </div>
                            <div className="pixel-corner corner-tl"></div>
                            <div className="pixel-corner corner-bl"></div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-center mb-2">
                                    <h4 className="text-primary font-bold tracking-widest text-xs uppercase">Trait</h4>
                                    <span className="text-black dark:text-white font-mono text-xs bg-primary/20 px-2 py-0.5 rounded border border-primary/50">ADAPTABLE</span>
                                </div>
                                <h3 className="text-2xl font-bold text-black dark:text-white mb-2 font-display">Versatile Developer</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
                                    I thrive in moving fluidly between different layers of complexity, from understanding high-level business goals to getting my hands dirty with code. My expertise lies in full-stack development, but what truly makes me stand out is my <span className="text-black dark:text-white font-bold border-b-2 border-primary">adaptability</span>. Whether part of a startup team or scaling a project, I bring a flexible mindset that fits wherever needed most.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Bottom CTA */}
                <div className="mt-12 flex flex-col items-center justify-center pb-4 text-center max-w-xl mx-auto">
                    <Link href="/contact" className="group relative inline-flex items-center justify-center bg-primary px-8 py-4 text-black font-bold tracking-wider text-lg uppercase transition-transform active:scale-95 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] border-2 border-black dark:border-white">
                        <i className="fa-solid fa-paper-plane mr-3 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform"></i>
                        Let&apos;s Collaborate
                    </Link>
                </div>

            </div>

        </section>
    );
}
