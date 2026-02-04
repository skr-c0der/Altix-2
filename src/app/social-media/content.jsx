"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import {
    TrendingUp,
    Users,
    Target,
    Settings,
    Search,
    FileText,
    Video,
    Rocket,
    ShieldCheck,
    Zap,
    Eye,
    Bot,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function SocialMediaContent() {
    return (
        <div className="min-h-screen flex flex-col bg-[#0b0c10]">
            <Navbar />
            <main className="flex-grow overflow-hidden">
                {/* HER0 SECCTION */}
                <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
                    {/* Background Glows */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
                        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
                    </div>

                    <div className="container mx-auto px-6 relative z-10">
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            {/* Text Content */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider mb-6">
                                    AI-POWERED GROWTH ENGINE
                                </div>
                                <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
                                    AI-Powered <span className="text-primary">Social Growth</span> for Modern Brands
                                </h1>
                                <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-lg">
                                    Leverage data-driven strategies and generative AI to dominate your niche with real-time analytics and automated content scaling.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <Button
                                        variant="glow"
                                        className="px-8"
                                        animate={{ boxShadow: ["0 0 20px rgba(102,252,241,0.3)", "0 0 35px rgba(102,252,241,0.6)", "0 0 20px rgba(102,252,241,0.3)"] }}
                                        transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                                    >
                                        Start Growing
                                    </Button>
                                    <Button variant="ghost" className="border border-white/10 hover:border-primary/50">
                                        View Case Studies
                                    </Button>
                                </div>
                            </motion.div>

                            {/* Visual Content */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="relative"
                            >
                                <div className="relative z-10 p-6 bg-[#1a1a1a]/80 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
                                    {/* Graph Header */}
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <p className="text-sm text-gray-400">Total Reach</p>
                                            <h3 className="text-2xl font-bold text-white">2.4M <span className="text-xs text-primary ml-2">+175%</span></h3>
                                        </div>
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <TrendingUp className="text-primary w-6 h-6" />
                                        </div>
                                    </div>

                                    {/* Mock Graph */}
                                    <div className="h-48 w-full flex items-end gap-2">
                                        {[30, 45, 35, 60, 50, 75, 65, 90, 80, 100].map((height, i) => (
                                            <motion.div
                                                key={i}
                                                initial={{ height: 0 }}
                                                animate={{ height: `${height}%` }}
                                                transition={{ duration: 1, delay: i * 0.1 }}
                                                className="flex-1 bg-gradient-to-t from-primary/10 to-primary rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
                                            />
                                        ))}
                                    </div>

                                    {/* Floating Badge */}
                                    <motion.div
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 1 }}
                                        className="absolute -bottom-6 -right-6 bg-[#0b0c10] p-4 rounded-xl border border-primary/30 shadow-[0_0_30px_rgba(102,252,241,0.2)] flex items-center gap-3"
                                    >
                                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                                        <span className="text-white font-semibold text-sm">Live Tracking</span>
                                    </motion.div>
                                </div>

                                {/* Decorative Elements */}
                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/30 rounded-full blur-[50px] -z-10" />
                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-[50px] -z-10" />
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* MARQUEE BRAND SECTION */}
                <section className="py-20 bg-white text-black overflow-hidden relative">
                    {/* Scrolling Text */}
                    <div className="relative w-full flex overflow-hidden mb-20 group">
                        <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
                            {[...Array(12)].map((_, i) => (
                                <div key={i} className="flex items-center mx-4">
                                    <span className="text-8xl md:text-[10rem] font-bold tracking-tighter text-transparent stroke-black stroke-2" style={{ WebkitTextStroke: "2px black" }}>
                                        Altix Codeit
                                    </span>
                                    <span className="ml-8 text-8xl md:text-[10rem] font-bold tracking-tighter text-black">
                                        Altix Codeit
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Content */}
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl">
                            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                                Build a social-first brand for a social-first world.
                            </h2>
                            <div className="space-y-6 text-lg md:text-xl text-gray-800 leading-relaxed">
                                <p>
                                    Social isn’t just a marketing channel – it’s a context in which people live. That’s been our philosophy since day one. And it’s why no one connects brands and people like we do.
                                </p>
                                <p>
                                    Whether you planned for it or not, your customers are discovering, interacting with, and buying from you through social algorithms. We ensure you control that narrative.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ANALYTICS SECTION */}
                <section className="py-20 bg-[#0b0c10] relative">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                            >
                                <TrendingUp className="w-10 h-10 text-primary mx-auto mb-4" />
                                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Real-Time Performance Analytics</h2>
                                <p className="text-gray-400 max-w-2xl mx-auto">Track your brand's pulse with our proprietary dashboard that continuously continually monitors engagement signals.</p>
                            </motion.div>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {[
                                { label: "Total Reach", value: "1.2M", growth: "+24%", icon: UsersGraphIcon },
                                { label: "Engagement Rate", value: "8.5%", growth: "+12%", icon: Target },
                                { label: "New Followers", value: "+15K", growth: "+200%", icon: Users },
                                { label: "Qualified Leads", value: "450+", growth: "+45%", icon: FilterIcon }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -5 }}
                                    className="p-6 bg-[#121212] border border-white/5 rounded-xl hover:border-primary/30 hover:shadow-[0_0_20px_rgba(102,252,241,0.1)] transition-all group"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="text-gray-400 text-sm font-medium">{stat.label}</span>
                                        <stat.icon className="w-5 h-5 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <div className="flex items-end gap-3">
                                        <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
                                        <span className="text-primary text-sm font-semibold mb-1">{stat.growth}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* GROWTH PROTOCOL TIMELINE */}
                <section className="py-24 bg-[#080808]">
                    <div className="container mx-auto px-6">
                        <div className="mb-20">
                            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">The Altix Growth Protocol</h2>
                            <p className="text-xl text-gray-400">A systematic, AI-driven approach to scaling your digital presence.</p>
                        </div>

                        <div className="space-y-8 relative">
                            {/* Vertical Line */}
                            <div className="absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-transparent hidden md:block" />

                            {[
                                { icon: Settings, title: "Channel Setup", badge: "Optimized Foundation", desc: "Complete technical audit, bio optimization, and pixel tracking setup to ensure data flows correctly from day one." },
                                { icon: Search, title: "Niche Research", badge: "Market Clarity", desc: "Deep-dive competitor analysis using AI sentiment tracking to identify content gaps and viral opportunities." },
                                { icon: FileText, title: "Strategy Blueprint", badge: "Custom Roadmap", desc: "Developing a content calendar, tone-of-voice guidelines, and KPI framework tailored to your business goals." },
                                { icon: Video, title: "AI Content Creation", badge: "High-Volume Quality", desc: "Generative assets, automated copywriting, and video editing to produce months of content in days." },
                                { icon: Rocket, title: "Follower Growth", badge: "Audience Expansion", desc: "Hybrid organic and paid acquisition strategies to rapidly increase your follower base with qualified users." },
                                { icon: ShieldCheck, title: "Brand Authority", badge: "Market Leadership", desc: "Establishing your brand as the thought leader through consistent, high-value engagement and community building." }
                            ].map((step, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex flex-col md:flex-row gap-8 items-start relative group"
                                >
                                    <div className="md:w-16 flex-shrink-0 flex justify-center z-10">
                                        <div className="w-16 h-16 bg-[#111] border border-white/10 rounded-full flex items-center justify-center group-hover:border-primary group-hover:shadow-[0_0_15px_rgba(102,252,241,0.3)] transition-all duration-300">
                                            <step.icon className="w-7 h-7 text-gray-400 group-hover:text-primary transition-colors" />
                                        </div>
                                    </div>
                                    <div className="flex-1 p-8 bg-[#121212] border border-white/5 rounded-2xl group-hover:bg-[#1a1a1a] transition-colors">
                                        <div className="flex flex-wrap items-center gap-4 mb-3">
                                            <h3 className="text-xl font-bold text-white">{step.title}</h3>
                                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full border border-primary/20">
                                                {step.badge}
                                            </span>
                                        </div>
                                        <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                                            {step.desc}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* TRUST / WHY ALTIX */}
                <section className="py-24 bg-[#0b0c10]">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Why Top Brands Trust Altix</h2>
                            <p className="text-gray-400">We replace guesswork with algorithms.</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { icon: Zap, title: "Algorithmic Agility", desc: "We adjust strategies in real-time based on platform algorithm updates, ensuring your reach never drops." },
                                { icon: Eye, title: "Transparent Reporting", desc: "No vanity metrics. We report on what matters: ROI, conversions, and tangible brand equity growth." },
                                { icon: Bot, title: "24/7 AI Monitoring", desc: "Our AI agents monitor your channels around the clock, flagging engagement opportunities instantly." }
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    whileHover={{ y: -10 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-8 bg-gradient-to-br from-[#121212] to-[#0a0a0a] border border-white/5 rounded-2xl hover:border-primary/30 transition-all text-center group"
                                >
                                    <div className="w-12 h-12 mx-auto bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                        <feature.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                                    <p className="text-sm text-gray-400 leading-relaxed">
                                        {feature.desc}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FINAL CTA */}
                <section className="py-32 relative overflow-hidden">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="max-w-4xl mx-auto p-12 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] border border-white/10 rounded-3xl text-center shadow-2xl relative overflow-hidden">
                            {/* Background Gradient */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

                            <div className="relative z-10">
                                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Dominate Your Niche?</h2>
                                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                                    Stop posting into the void. Start building a data-backed social media empire.
                                </p>
                                <Button
                                    variant="primary"
                                    className="px-10 py-6 text-lg mx-auto"
                                    animate={{ boxShadow: ["0 0 40px rgba(102,252,241,0.3)", "0 0 60px rgba(102,252,241,0.6)", "0 0 40px rgba(102,252,241,0.3)"] }}
                                    transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
                                >
                                    Book Free Consultation
                                </Button>
                                <p className="mt-6 text-xs text-gray-500">No commitment required. Free 30-min strategy audit.</p>
                            </div>

                            {/* Glows */}
                            <div className="absolute top-[-50%] left-[-20%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
                            <div className="absolute bottom-[-50%] right-[-20%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

// Helper icons
const UsersGraphIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
)

const FilterIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
)
