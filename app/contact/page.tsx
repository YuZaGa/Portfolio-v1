"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("submitting");

        const form = e.currentTarget;
        const formData = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/mbdapjbz", {
                method: "POST",
                body: formData,
                headers: {
                    Accept: "application/json",
                },
            });

            if (response.ok) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
            }
        } catch (error) {
            console.error("Form submission error:", error);
            setStatus("error");
        }
    };

    return (
        <div className="pt-32 pb-20 relative px-4 flex flex-col items-center justify-center min-h-[80vh]">
            <div className="w-full max-w-4xl z-10 space-y-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-center space-y-4"
                >
                    <h1 className="font-display text-3xl md:text-5xl uppercase tracking-widest text-black dark:text-white drop-shadow-[0_0_8px_rgba(251,191,36,0.3)] dark:drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">
                        GET IN TOUCH
                    </h1>
                    <p className="font-mono text-xl md:text-2xl text-gray-600 dark:text-gray-400">
                        Have a project in mind? Let&apos;s build something awesome together.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative bg-white dark:bg-[#0a0a0a] border-2 border-black dark:border-gray-600 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_#333] w-full pixel-corners"
                >
                    <div className="bg-primary h-10 flex items-center justify-between px-4 border-b-2 border-black dark:border-gray-600">
                        <span className="font-display text-[10px] md:text-xs text-black tracking-wider font-bold">COMMUNICATION_LINK.EXE</span>
                        <div className="flex space-x-2">
                            <div className="w-3 h-3 bg-white border border-black pixel-corners"></div>
                            <div className="w-3 h-3 bg-white border border-black pixel-corners"></div>
                            <div className="w-3 h-3 bg-white border border-black pixel-corners"></div>
                        </div>
                    </div>

                    <div className="p-6 md:p-10 font-mono text-lg space-y-8 relative overflow-hidden">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[100px] rounded-full pointer-events-none"></div>

                        <div className="space-y-2 text-primary relative z-10">
                            <p className="flex items-center gap-2">
                                <i className="fa-solid fa-chevron-right text-sm"></i>
                                INITIALIZING MESSAGE PROTOCOL...
                            </p>
                            <p className="flex items-center gap-2">
                                <i className="fa-solid fa-chevron-right text-sm"></i>
                                CONNECTION ESTABLISHED.
                            </p>
                            <p className="flex items-center gap-2">
                                <i className="fa-solid fa-chevron-right text-sm"></i>
                                PLEASE ENTER YOUR CREDENTIALS:
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8 mt-8 relative z-10">
                            <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 group">
                                <label className="whitespace-nowrap text-gray-500 dark:text-gray-400 w-32 font-bold" htmlFor="name">USER_NAME &gt;</label>
                                <div className="flex-1 relative">
                                    <input
                                        required
                                        autoComplete="off"
                                        className="w-full bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-0 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 p-0 pb-1 font-mono text-xl transition-colors"
                                        id="name"
                                        name="name"
                                        placeholder="John Doe_"
                                        type="text"
                                        disabled={status === "submitting" || status === "success"}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 group">
                                <label className="whitespace-nowrap text-gray-500 dark:text-gray-400 w-32 font-bold" htmlFor="email">USER_EMAIL &gt;</label>
                                <div className="flex-1 relative">
                                    <input
                                        required
                                        autoComplete="off"
                                        className="w-full bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-0 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 p-0 pb-1 font-mono text-xl transition-colors"
                                        id="email"
                                        name="email"
                                        placeholder="john@example.com_"
                                        type="email"
                                        disabled={status === "submitting" || status === "success"}
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 group">
                                <label className="whitespace-nowrap text-gray-500 dark:text-gray-400 w-32 pt-1 font-bold" htmlFor="message">DATA_PACKET &gt;</label>
                                <div className="flex-1 relative">
                                    <textarea
                                        required
                                        className="w-full bg-transparent border-0 border-b-2 border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-0 text-black dark:text-white placeholder-gray-400 dark:placeholder-gray-600 p-0 pb-1 font-mono text-xl resize-none transition-colors"
                                        id="message"
                                        name="message"
                                        placeholder="Type your message here..."
                                        rows={4}
                                        disabled={status === "submitting" || status === "success"}
                                    ></textarea>
                                </div>
                            </div>

                            <div className="flex justify-end pt-6">
                                <button
                                    disabled={status === "submitting" || status === "success"}
                                    className="group relative inline-flex items-center justify-center px-8 py-3 font-display text-sm tracking-widest text-black bg-primary hover:bg-yellow-400 transition-all border-2 border-black pixel-corners shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 transform disabled:opacity-50 disabled:cursor-not-allowed"
                                    type="submit"
                                >
                                    <i className={`fa-solid ${status === 'submitting' ? 'fa-spinner fa-spin' : status === 'success' ? 'fa-check' : 'fa-terminal'} mr-3 text-base group-hover:translate-x-1 transition-transform`}></i>
                                    {status === "submitting" ? "EXECUTING..." : status === "success" ? "TRANSMITTED!" : "EXECUTE_SEND"}
                                </button>
                            </div>

                            {status === "success" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 p-4 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-mono text-sm"
                                >
                                    &gt; DATA_PACKET DELIVERED SUCCESSFULLY. I will respond to your query shortly.
                                </motion.div>
                            )}

                            {status === "error" && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mt-4 p-4 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 font-mono text-sm"
                                >
                                    &gt; ERROR: FAILED TO TRANSMIT DATA_PACKET. PLEASE TRY AGAIN OR CONTACT DIRECTLY VIA SOCIAL_NET.
                                </motion.div>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
