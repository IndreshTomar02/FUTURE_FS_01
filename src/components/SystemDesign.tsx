"use client";

import { motion } from "framer-motion";
import { Network, ServerCog, Cpu } from "lucide-react";

export default function SystemDesign() {
    return (
        <section id="system-design" className="py-24 md:py-32 border-t border-white/5">
            <div className="max-w-6xl mx-auto px-6 md:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="mb-16 md:mb-20 text-center"
                >
                    <span className="text-sm uppercase tracking-widest text-accent mb-4 block">Architecture</span>
                    <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6">System Design & Architecture Thinking</h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                    {/* AI Chat Architecture */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="p-8 border border-white/10 rounded-2xl bg-card flex flex-col h-full"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <Network className="w-10 h-10 text-accent" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">AI Chat Architecture</h3>
                        </div>

                        <div className="space-y-4 mb-8 flex-grow">
                            <p className="text-gray-300 leading-relaxed">
                                A scalable, real-time architecture built to handle continuous AI completions with strict latency and persistence requirements.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl bg-background border border-white/5 font-mono text-sm text-gray-400">
                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-1">
                                    <span className="text-accent">1. Client / Frontend</span>
                                    <span>   React + WebSocket</span>
                                </div>
                                <div className="pl-4 border-l border-white/10 flex flex-col gap-1">
                                    <span className="text-green-400">↓ API Layer (Express/Next)</span>
                                    <span className="text-purple-400">↓ Caching Layer (Redis)</span>
                                    <span className="text-blue-400">↓ Gemini API (LLM)</span>
                                    <span className="text-yellow-400">↓ MongoDB (Persistence)</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-accent">6. Scalable Deployment</span>
                                    <span>   Docker + Load Balancer</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* CRM Architecture */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 }}
                        className="p-8 border border-white/10 rounded-2xl bg-card flex flex-col h-full"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <ServerCog className="w-10 h-10 text-accent" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">CRM / Lead System</h3>
                        </div>

                        <div className="space-y-4 mb-8 flex-grow">
                            <p className="text-gray-300 leading-relaxed">
                                A robust multi-tenant lead management system enforcing strict data isolation and role-based access control.
                            </p>
                        </div>

                        <div className="p-6 rounded-xl bg-background border border-white/5 font-mono text-sm text-gray-400">
                            <div className="flex flex-col gap-3">
                                <div className="flex flex-col gap-1">
                                    <span className="text-accent">1. Client Application</span>
                                </div>
                                <div className="pl-4 border-l border-white/10 flex flex-col gap-1">
                                    <span className="text-green-400">↓ Express API</span>
                                    <span className="text-purple-400">↓ Auth Middleware (RBAC)</span>
                                    <span className="text-yellow-400">↓ MongoDB</span>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <span className="text-accent">5. Admin Dashboard</span>
                                    <span>   Role-based access</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Scalability Principles */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.3 }}
                        className="p-8 border border-white/10 rounded-2xl bg-card lg:col-span-2"
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <Cpu className="w-10 h-10 text-accent" />
                            </div>
                            <h3 className="text-2xl font-bold text-white">Scalability Principles</h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {[
                                { title: "Stateless APIs", desc: "Horizontal scaling friendly architecture with token-based auth." },
                                { title: "DB Indexing", desc: "Optimizing read-heavy queries via compound and partial indexes." },
                                { title: "Caching Strategy", desc: "Reducing DB load with Redis for frequent read operations." },
                                { title: "Horizontal Scaling", desc: "Load balancing across multiple instances to handle peak traffic." },
                                { title: "CDN Optimization", desc: "Serving static assets at edge locations for minimal latency." }
                            ].map((principle) => (
                                <div key={principle.title} className="p-6 bg-background rounded-xl border border-white/5">
                                    <h4 className="text-white font-semibold mb-2">{principle.title}</h4>
                                    <p className="text-sm text-gray-400">{principle.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
