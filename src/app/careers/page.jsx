"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { ApplicationModal } from "@/components/ui/ApplicationModal";
import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Zap, Rocket, Box, Users, Globe } from "lucide-react";
import { FadeUp, FadeIn, StaggerContainer, StaggerItem, ScaleIn } from "@/components/ui/ScrollAnimations";
import { motion } from "framer-motion";


const benefits = [
    {
        icon: Zap,
        title: "First Principles Thinking",
        description: "We don't just solve tasks; we deconstruct problems to their fundamental truths. We avoid reasoning by analogy and instead build solutions from the ground up to reinvent norms.",
    },
    {
        icon: Rocket,
        title: "Speed & Scale",
        description: "Rapid deployment doesn't mean technical debt. We engineer for horizontal scalability from day one, ensuring your MVP can handle enterprise-grade loads when you grow.",
    },
    {
        icon: Box,
        title: "Product Mindset",
        description: "We are founders ourselves. We don't just deliver features; we focus on cohesive outcomes, user retention, and market fit. We build businesses, not just repositories.",
    },
];

export default function Careers() {
    const [selectedRole, setSelectedRole] = useState(null);
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");

    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const res = await fetch("/api/careers");
                if (res.ok) {
                    const data = await res.json();
                    setRoles(data);
                }
            } catch (error) {
                console.error("Failed to fetch jobs:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchRoles();
    }, []);

    const filteredRoles = selectedCategory === "All"
        ? roles
        : roles.filter(role => {
            // Case-insensitive helpers
            const match = (str) => (str || "").toLowerCase().includes(selectedCategory.toLowerCase());
            const hasTag = (tagPart) => (role.tags || []).some(t => t.toLowerCase().includes(tagPart.toLowerCase()));
            const titleHas = (str) => (role.title || "").toLowerCase().includes(str.toLowerCase());

            // 1. Direct match (e.g. category "Design" matches tag "Web Design")
            if (match(role.type)) return true;
            if (hasTag(selectedCategory)) return true;
            if (titleHas(selectedCategory)) return true;

            // 2. Category-specific heuristic matches
            if (selectedCategory === "Engineering") {
                return hasTag("engineering") ||
                    titleHas("developer") ||
                    titleHas("engineer") ||
                    titleHas("architect") ||
                    titleHas("stack");
            }
            if (selectedCategory === "Design") {
                return hasTag("design") ||
                    titleHas("designer") ||
                    titleHas("ui") ||
                    titleHas("ux") ||
                    titleHas("creative") ||
                    titleHas("editor") ||
                    titleHas("artist");
            }
            if (selectedCategory === "Product") {
                return hasTag("product") ||
                    titleHas("manager") ||
                    titleHas("owner") ||
                    titleHas("lead");
            }

            return false;
        });

    return (
        <div className="min-h-screen flex flex-col">
            <ApplicationModal
                isOpen={!!selectedRole}
                onClose={() => setSelectedRole(null)}
                roleTitle={selectedRole}
            />
            <Navbar />

            <main className="flex-grow pt-32">
                {/* Hero */}
                <section className="relative container mx-auto px-6 mb-24 pt-10 text-center min-h-[60vh] flex flex-col justify-center items-center">
                    {/* Background Ambient Glows */}
                    <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none mix-blend-screen" />
                    <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3 -z-10 pointer-events-none mix-blend-screen" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-primary/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

                    <FadeUp>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-gray-300 mb-8 shadow-lg shadow-black/20">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            We are actively hiring.
                        </div>

                        <h1 className="text-6xl md:text-8xl font-bold text-white mb-8 tracking-tight leading-[1.1]">
                            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-primary">Excellence</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
                            Join our team of world-class engineers building the future of scalable, AI-driven software solutions. We value craftsmanship, collaboration, and continuous learning.
                        </p>

                        <div className="flex justify-center gap-6">
                            <Link href="#roles">
                                <Button className="bg-primary/10 text-primary border border-primary/50 hover:bg-primary/20 hover:border-primary hover:shadow-[0_0_30px_rgba(102,252,241,0.3)] px-10 py-6 rounded-full text-lg transition-all duration-300">
                                    View Openings
                                </Button>
                            </Link>
                        </div>
                    </FadeUp>
                </section>

                {/* DNA / Why Choose Altix */}
                <section className="container mx-auto px-6 mb-32">
                    <FadeIn>
                        <div className="text-center mb-16">
                            <h2 className="text-sm font-bold text-primary mb-4 tracking-widest uppercase">Our DNA</h2>
                            <h3 className="text-4xl md:text-5xl font-bold text-white">Why builders choose Altix</h3>
                            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto mt-6 rounded-full" />
                            <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
                                The core principles that drive our engineering decisions and set us apart from traditional agencies.
                            </p>
                        </div>
                    </FadeIn>

                    <StaggerContainer className="grid md:grid-cols-3 gap-8">
                        {benefits.map((benefit, index) => (
                            <StaggerItem key={index} className="h-full">
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="group h-full relative p-10 rounded-[2.5rem] bg-[#080808] border border-white/5 backdrop-blur-sm overflow-hidden transition-all duration-500 flex flex-col hover:border-primary/50 hover:shadow-[0_0_50px_rgba(102,252,241,0.15)]"
                                >
                                    {/* Hover Gradient Glow */}
                                    <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                    {/* Icon */}
                                    <div className="w-16 h-16 rounded-2xl border border-white/10 bg-white/5 text-gray-400 flex items-center justify-center mb-10 transition-all duration-300 relative z-10 group-hover:bg-primary/10 group-hover:border-primary/30 group-hover:text-primary group-hover:scale-110">
                                        <benefit.icon size={32} strokeWidth={1.5} />
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10 flex-grow">
                                        <h4 className="text-2xl font-bold text-white mb-6 transition-colors duration-300 group-hover:text-primary">
                                            {benefit.title}
                                        </h4>
                                        <p className="text-gray-400 leading-relaxed font-light text-[15px] group-hover:text-gray-300 transition-colors">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </StaggerItem>
                        ))}
                    </StaggerContainer>
                </section>

                {/* Life at Altix - Image Grid Placeholder */}
                <section className="container mx-auto px-6 mb-24">
                    <FadeUp>
                        <h2 className="text-sm font-bold text-primary mb-8 tracking-widest uppercase">Culture</h2>
                        <h3 className="text-3xl font-bold text-white mb-12">Life at Altix</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-96">
                            <div className="col-span-2 md:col-span-2 row-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent animate-pulse" />
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold uppercase tracking-widest group-hover:text-primary/50 transition-colors">Team Retreats</div>
                            </div>
                            <div className="relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent animate-pulse" />
                            </div>
                            <div className="relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent animate-pulse" />
                            </div>
                            <div className="col-span-2 relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent animate-pulse" />
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold uppercase tracking-widest group-hover:text-primary/50 transition-colors">Innovation Labs</div>
                            </div>
                        </div>
                    </FadeUp>
                </section>

                {/* Open Roles */}
                <section id="roles" className="container mx-auto px-6 mb-32 max-w-5xl">
                    <FadeUp className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div>
                            <h2 className="text-4xl font-bold text-white mb-4">Open Roles</h2>
                            <p className="text-gray-400 max-w-lg">Join the 1% of engineers building the next generation of tech. We are looking for obsessive builders.</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {['All', 'Engineering', 'Product', 'Design'].map((filter, i) => (
                                <button
                                    key={filter}
                                    onClick={() => setSelectedCategory(filter)}
                                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${selectedCategory === filter ? 'bg-primary text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'}`}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </FadeUp>

                    {loading ? (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-6" />
                            <p className="text-gray-400">Loading positions...</p>
                        </div>
                    ) : (
                        <StaggerContainer key={selectedCategory} className="space-y-4 min-h-[200px]">
                            {filteredRoles.length === 0 ? (
                                <div className="text-center py-20 glass-card rounded-2xl border border-white/5">
                                    <p className="text-xl text-white font-medium mb-2">No open positions in {selectedCategory}</p>
                                    <p className="text-gray-400">Check back later or join our talent network.</p>
                                </div>
                            ) : (
                                filteredRoles.map((role, index) => (
                                    <StaggerItem key={role._id || index} className="group">
                                        <motion.div
                                            whileHover={{ scale: 1.01 }}
                                            className="relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 flex flex-col md:flex-row md:items-center justify-between gap-6"
                                        >
                                            {/* Glow Effect */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                            <div className="relative z-10">
                                                <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors duration-300">{role.title}</h4>
                                                <div className="flex flex-wrap gap-3 items-center text-sm text-gray-400">
                                                    <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/5"><Globe size={14} className="text-primary" /> {role.type}</span>
                                                    {(role.tags || []).map(tag => (
                                                        <span key={tag} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/5 text-gray-300 group-hover:border-primary/20 group-hover:text-primary transition-colors">
                                                            {tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>

                                            <Button
                                                variant="glow"
                                                className="shrink-0 relative z-10 opacity-80 group-hover:opacity-100"
                                                onClick={() => setSelectedRole(role.title)}
                                            >
                                                Apply Now <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                                            </Button>
                                        </motion.div>
                                    </StaggerItem>
                                ))
                            )}
                        </StaggerContainer>
                    )}
                </section>
            </main>
            <Footer />
        </div >
    );
}
