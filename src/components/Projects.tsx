"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const projects = [
    {
        title: "MChat — Generative AI Chat Application",
        description: "An advanced chat interface integrated with AI models for contextual conversation tracking.",
        architecture: "Client → Next.js API → Gemini API → MongoDB",
        techStack: ["Gemini API", "MongoDB persistence", "Modular AI architecture", "Voice-ready architecture"],
        github: "#",
    },
    {
        title: "AI-Assisted Rural Healthcare Platform",
        description: "A telemedicine system optimizing patient-doctor matching and extending accessibility to rural areas.",
        architecture: "Multilingual Client → Translation Layer → AI Mapping → Doctor Dashboard",
        techStack: ["Multilingual AI input", "AI doctor mapping", "Accessibility-first design"],
        github: "#",
    },
    {
        title: "AI-Integrated Apiary Management System",
        description: "Research-driven platform to ingest environmental data and provide AI-based predictive analytics for beekeepers.",
        architecture: "Sensors → Data Ingestion → AI Model → Dashboard",
        techStack: ["Service-oriented architecture", "Data ingestion pipelines", "Experimental research framework"],
        github: "#",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mb-16 md:mb-20 text-center"
                >
                    <span className="text-sm uppercase tracking-widest text-accent mb-4 block">Selected Work</span>
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">Production Projects</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="p-8 border border-white/10 rounded-2xl bg-card flex flex-col h-full"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-4 rounded-xl bg-accent/10 text-accent border border-accent/20">
                                    <ExternalLink className="w-5 h-5" />
                                </div>
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 text-gray-400 hover:text-white transition-colors"
                                    aria-label="GitHub Repository"
                                >
                                    <Github className="w-5 h-5" />
                                </a>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-4">
                                {project.title}
                            </h3>

                            <p className="text-base text-gray-400 mb-6 flex-grow">
                                {project.description}
                            </p>

                            <div className="mb-6 p-4 rounded-xl bg-background/50 border border-white/5 text-sm">
                                <span className="block text-accent font-semibold mb-1">Architecture Focus</span>
                                <span className="text-gray-300 font-mono text-xs">{project.architecture}</span>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 text-xs rounded-lg border border-white/10 bg-white/5 text-gray-300"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
