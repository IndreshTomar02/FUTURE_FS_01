"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mb-16 md:mb-20 text-center"
                >
                    <span className="text-sm uppercase tracking-widest text-accent mb-4 block">About Me</span>
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">Professional Summary</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="space-y-6 text-base md:text-lg leading-relaxed text-gray-300"
                    >
                        <p>
                            I am a CSE undergraduate specializing in generative AI and full-stack development.
                            My approach combines a research-oriented mindset with strong foundational knowledge in Data Structures and Algorithms.
                        </p>
                        <p>
                            I prioritize production-focused architecture thinking—ensuring the systems I build are not just functional prototypes, but scalable, maintainable, and robust platforms ready for real-world traffic.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="p-8 border border-white/10 rounded-2xl bg-card font-mono text-sm md:text-base shadow-xl"
                    >
                        <div className="flex gap-2 mb-4 border-b border-white/5 pb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                        </div>
                        <pre className="text-gray-300 overflow-x-auto whitespace-pre-wrap">
                            <code>
                                <span className="text-purple-400">const</span>{" "}
                                <span className="text-blue-400">engineer</span>{" "}
                                <span className="text-white">=</span>{" {"}
                                {"\n  "}
                                <span className="text-white">name:</span>{" "}
                                <span className="text-green-400">"Indresh Tomar"</span>,
                                {"\n  "}
                                <span className="text-white">role:</span>{" "}
                                <span className="text-green-400">"AI Full Stack Engineer"</span>,
                                {"\n  "}
                                <span className="text-white">focus:</span>{" ["}
                                {"\n    "}
                                <span className="text-green-400">"GenAI"</span>,
                                {"\n    "}
                                <span className="text-green-400">"Systems"</span>,
                                {"\n    "}
                                <span className="text-green-400">"Scalability"</span>
                                {"\n  ]"}
                                {"\n};"}
                            </code>
                        </pre>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
