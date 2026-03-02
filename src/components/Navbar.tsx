"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Home", href: "#" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Architecture", href: "#system-design" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-6xl mx-auto px-6 md:px-8 flex items-center justify-between">
                <a href="#" className="text-xl font-bold tracking-tighter text-white">
                    IT<span className="text-accent">.</span>
                </a>

                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                <div className="hidden md:flex items-center gap-6">
                    <a
                        href="https://linkedin.com/in/indreshtomar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                    >
                        LinkedIn <ArrowUpRight className="w-4 h-4 opacity-70" />
                    </a>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                    >
                        Resume <ArrowUpRight className="w-4 h-4 opacity-70" />
                    </a>
                </div>

                {/* Mobile menu button could go here, keeping it simple for now as requested */}
                <div className="md:hidden flex items-center gap-4">
                    <a href="https://linkedin.com/in/indreshtomar" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white">
                        <ArrowUpRight className="w-5 h-5" />
                    </a>
                    <a href="#contact" className="text-sm font-medium text-accent">Contact</a>
                </div>
            </div>
        </motion.header>
    );
}
