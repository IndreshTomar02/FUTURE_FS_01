"use client";

import { motion } from "framer-motion";
import { Terminal, Layout, Server, Database, BrainCircuit, Cloud } from "lucide-react";

const skillCategories = [
    {
        title: "Core Engineering",
        icon: <Terminal className="w-5 h-5 text-accent" />,
        skills: ["C", "C++", "Python", "SQL", "JavaScript", "TypeScript"],
    },
    {
        title: "Frontend",
        icon: <Layout className="w-5 h-5 text-accent" />,
        skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Framer Motion"],
    },
    {
        title: "Backend",
        icon: <Server className="w-5 h-5 text-accent" />,
        skills: ["Node.js", "Express.js", "REST APIs", "Next.js API Routes", "Nodemailer"],
    },
    {
        title: "Databases",
        icon: <Database className="w-5 h-5 text-accent" />,
        skills: ["MongoDB", "PostgreSQL", "MySQL", "Mongoose ODM", "DB Indexing"],
    },
    {
        title: "AI & GenAI",
        icon: <BrainCircuit className="w-5 h-5 text-accent" />,
        skills: ["Gemini API", "AI-Integrated Systems", "ML Fundamentals", "Prompt Engineering", "LLM APIs"],
    },
    {
        title: "Cloud & DevOps",
        icon: <Cloud className="w-5 h-5 text-accent" />,
        skills: ["AWS Core Concepts", "NPTEL Cloud Certified", "Vercel", "Git & GitHub", "REST Architecture"],
    },
];

export default function Skills() {
    return (
        <section id="skills" className="py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mb-16 md:mb-20 text-center"
                >
                    <span className="text-sm uppercase tracking-widest text-accent mb-4 block">Technical Arsenal</span>
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">Skills & Technologies</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="p-8 border border-white/10 rounded-2xl bg-card flex flex-col items-center text-center h-full"
                        >
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10 mb-6">
                                {category.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-6 w-full border-b border-white/5 pb-4">
                                {category.title}
                            </h3>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {category.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-4 py-2 text-sm rounded-lg border border-white/10 bg-white/5 text-gray-300"
                                    >
                                        {skill}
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
