import Link from "next/link";

// Visitor count was originally backed by a private Supabase project and an
// /api/views route. That integration was removed for the open-source release;
// this placeholder keeps the footer readout intact. Swap in your own counter
// (or set this to a real number) if you want live stats.
const VISITOR_COUNT_PLACEHOLDER = 2000;

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="w-full relative py-12 px-4 mt-auto bg-background-light dark:bg-background-dark overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80"></div>

            <div className="max-w-4xl mx-auto flex flex-col items-center gap-10">
                <div className="w-full text-center space-y-6">
                    <div className="inline-block relative">
                        <h2 className="text-xl md:text-2xl tracking-[0.2em] font-bold font-display uppercase border-b-2 border-primary pb-1 mb-2 text-gray-900 dark:text-white">
                            System Map
                        </h2>
                    </div>

                    <nav className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm md:text-base font-mono font-bold text-gray-600 dark:text-gray-400">
                        <Link href="/" className="group flex items-center gap-2 hover:text-primary transition-colors duration-200">
                            <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 group-hover:bg-primary transition-colors"></span>
                            <span className="opacity-70 group-hover:opacity-100">{'// '}HOME</span>
                        </Link>
                        <Link href="/projects" className="group flex items-center gap-2 hover:text-primary transition-colors duration-200">
                            <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 group-hover:bg-primary transition-colors"></span>
                            <span className="opacity-70 group-hover:opacity-100">{'// '}PROJECTS</span>
                        </Link>
                        <Link href="/blog" className="group flex items-center gap-2 hover:text-primary transition-colors duration-200">
                            <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 group-hover:bg-primary transition-colors"></span>
                            <span className="opacity-70 group-hover:opacity-100">{'// '}BLOG</span>
                        </Link>
                        <Link href="/about" className="group flex items-center gap-2 hover:text-primary transition-colors duration-200">
                            <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 group-hover:bg-primary transition-colors"></span>
                            <span className="opacity-70 group-hover:opacity-100">{'// '}ABOUT</span>
                        </Link>
                    </nav>
                    {/* Additional Links Row */}
                    <nav className="flex flex-wrap justify-center gap-6 md:gap-10 text-sm md:text-base font-mono font-bold text-gray-600 dark:text-gray-400 mt-2">
                        <Link href="/404" className="group flex items-center gap-2 hover:text-primary transition-colors duration-200">
                            <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 group-hover:bg-primary transition-colors"></span>
                            <span className="opacity-70 group-hover:opacity-100">{'// '}404</span>
                        </Link>
                        <Link href="/test-500" className="group flex items-center gap-2 hover:text-primary transition-colors duration-200">
                            <span className="w-2 h-2 bg-gray-400 dark:bg-gray-600 group-hover:bg-primary transition-colors"></span>
                            <span className="opacity-70 group-hover:opacity-100">{'// '}500</span>
                        </Link>
                    </nav>
                </div>

                {/* Visitor counter stylized as a retro terminal readout */}
                <div className="bg-surface-light dark:bg-[#111111] border-2 border-border-light dark:border-border-dark p-4 w-full max-w-sm flex items-center justify-center gap-4 relative pixel-corners group">
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-primary border border-gray-200 dark:border-gray-700">
                        <i className="fa-solid fa-terminal text-sm"></i>
                    </div>
                    <div className="text-sm font-mono tracking-wide text-gray-600 dark:text-gray-400">
                        VISITOR_COUNT: <span className="font-bold text-primary animate-pulse">
                            {VISITOR_COUNT_PLACEHOLDER.toLocaleString()}
                        </span>
                    </div>
                </div>

                {/* Social Links */}
                <div className="flex items-center gap-6 mt-2">
                    <a
                        href="https://github.com/YuZaGa"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="relative block w-12 h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group"
                    >
                        <i className="fab fa-github text-2xl text-gray-900 dark:text-white group-hover:text-primary transition-colors"></i>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/yumn-gauhar/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="relative block w-12 h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group"
                    >
                        <i className="fab fa-linkedin-in text-xl text-gray-900 dark:text-white group-hover:text-primary transition-colors"></i>
                    </a>
                    <a
                        href="https://x.com/CodiestCat"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter"
                        className="relative block w-12 h-12 bg-surface-light dark:bg-black border-2 border-gray-900 dark:border-white shadow-[4px_4px_0_0_#FBBF24] flex items-center justify-center hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#FBBF24] transition-all duration-200 group"
                    >
                        <i className="fab fa-twitter text-xl text-gray-900 dark:text-white group-hover:text-primary transition-colors"></i>
                    </a>
                </div>

                <div className="text-center space-y-2 pt-2 font-mono">
                    <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                        Built with <span className="text-pink-500 mx-1">❤️</span> <Link href="/" className="text-primary hover:underline decoration-primary font-bold">@Yuzaga</Link>
                    </p>
                    <p className="text-[10px] md:text-xs text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                        © {currentYear} All systems operational.
                    </p>
                </div>
            </div>
        </footer>
    );
}
