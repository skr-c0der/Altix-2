"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ArrowRight, BookOpen, Calendar, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/ScrollAnimations";
import { FAQSection } from "@/components/ui/FAQSection";

export default function Blogs() {
    const [posts, setPosts] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All Blogs");

    const CATEGORIES = ["All Blogs", "Tech Strategy", "AI & ML", "Social Media", "Engineering"];

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await fetch("/api/blogs", { cache: "no-store" });
                if (res.ok) {
                    const data = await res.json();
                    setPosts(data);
                }
            } catch (error) {
                console.error("Failed to fetch blogs", error);
            }
        };
        fetchPosts();
    }, []);

    // Helper to determine category based on title keywords (since DB lacks category)
    const getCategory = (post) => {
        const title = post.title.toLowerCase();

        // Check AI & ML first (more specific tech terms)
        if (title.includes("ai") || title.includes("ml") || title.includes("gpt") || title.includes("llm") || title.includes("intelligence") || title.includes("neural") || title.includes("model")) {
            return "AI & ML";
        }

        // Check Social Media (keywords specific to social platforms/growth)
        if (title.includes("social") || title.includes("media") || title.includes("seo") || title.includes("followers") || title.includes("audience")) {
            return "Social Media";
        }

        // Check Tech Strategy
        if (title.includes("strategy") || title.includes("gtm") || title.includes("business") || title.includes("scale") || title.includes("startup")) {
            return "Tech Strategy";
        }

        return "Engineering"; // Default fallback
    };

    const filteredPosts = posts.filter(post => {
        if (activeCategory === "All Blogs") return true;
        // Use DB category if available, else fallback to keyword matching
        const cat = post.category || getCategory(post);
        return cat === activeCategory;
    });

    return (
        <div className="min-h-screen flex flex-col bg-[#050505]">
            <Navbar />

            <main className="flex-grow pt-32 pb-24">
                <section className="container mx-auto px-6">
                    <FadeUp className="text-center max-w-4xl mx-auto mb-16">
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                            Latest Engineering Insights & <span className="text-[#66fcf1]">AI Trends</span>
                        </h1>
                        <p className="text-xl text-gray-400">
                            Thought leadership and technical deep dives from our team.
                        </p>
                    </FadeUp>

                    {/* Filter Bar */}
                    <div className="flex flex-wrap justify-center gap-3 mb-16">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all border ${activeCategory === cat
                                    ? "bg-[#66fcf1] text-black border-[#66fcf1]"
                                    : "bg-white/5 text-gray-400 border-white/10 hover:border-[#66fcf1]/50 hover:text-white"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.length === 0 ? (
                            <div className="col-span-full text-center py-20 bg-white/5 rounded-2xl border border-white/10 border-dashed">
                                <p className="text-gray-400">No posts found in this category.</p>
                            </div>
                        ) : (
                            filteredPosts.map((post, i) => {
                                // Use DB category if available, else fallback to keyword matching
                                const category = post.category || getCategory(post);

                                return (
                                    <div key={i} className="group cursor-pointer h-full">
                                        <div className="bg-[#0b0c10] rounded-3xl overflow-hidden border border-white/10 group-hover:border-[#66fcf1]/50 transition-all duration-300 h-full flex flex-col relative shadow-xl">
                                            <Link href={`/blogs/${post.slug}`} className="absolute inset-0 z-30" aria-label={`Read ${post.title}`} />

                                            {/* Image Container */}
                                            <div className="h-48 overflow-hidden relative">
                                                {post.coverImage && (
                                                    <Image
                                                        src={post.coverImage}
                                                        alt={post.title}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                                                    />
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-transparent opacity-80" />

                                                {/* Category Badge */}
                                                <div className="absolute top-4 left-4 z-40">
                                                    <span className="px-3 py-1 rounded-full bg-[#66fcf1] text-black text-[10px] font-bold uppercase tracking-wider">
                                                        {category}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6 flex flex-col flex-grow -mt-4 relative z-20">
                                                <h2 className="text-lg font-bold text-white mb-2 group-hover:text-[#66fcf1] transition-colors leading-tight">
                                                    {post.title}
                                                </h2>
                                                <p className="text-gray-400 mb-6 flex-grow line-clamp-3">
                                                    {post.excerpt}
                                                </p>

                                                <div className="flex flex-col gap-4 mt-auto">
                                                    <div className="flex items-center gap-3 text-sm text-gray-500">
                                                        <span className="text-gray-300">By {post.author}</span>
                                                        <span className="w-1 h-1 rounded-full bg-gray-600" />
                                                        <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                                                    </div>

                                                    <div className="pt-4 border-t border-white/5 flex items-center text-[#66fcf1] font-bold group-hover:gap-2 transition-all w-fit">
                                                        Read Article <ArrowRight size={18} className="ml-2 group-hover:ml-0" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </section>

                {/* FAQ Section */}
                <FAQSection />

            </main>
            <Footer />
        </div >
    );
}
