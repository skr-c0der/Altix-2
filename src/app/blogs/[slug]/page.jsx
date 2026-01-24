import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import dbConnect from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Calendar, User, Clock } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn, FadeUp } from "@/components/ui/ScrollAnimations";

export async function generateMetadata({ params }) {
    const { slug } = await params;
    await dbConnect();
    const post = await Blog.findOne({ slug });

    if (!post) {
        return {
            title: "Post Not Found",
        };
    }

    return {
        title: `${post.title} | Altix Codeit`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.coverImage || "/og-default.jpg"],
        },
    };
}

export default async function BlogPost({ params }) {
    const { slug } = await params;
    await dbConnect();
    const post = await Blog.findOne({ slug });

    if (!post) {
        return notFound();
    }

    // Convert Date to string for display consistency
    const dateString = new Date(post.createdAt).toLocaleDateString();

    // Sanitize content to remove AI citation artifacts that break MDX
    const sanitizedContent = post.content.replace(/:\s*contentReference\[.*?\]\{.*?\}/g, "");

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-grow pt-32 pb-24">
                <article className="container mx-auto px-6 max-w-4xl">
                    <FadeUp>
                        <Link href="/blogs" className="inline-flex items-center text-gray-400 hover:text-primary mb-8 transition-colors">
                            <ArrowLeft size={16} className="mr-2" /> Back to Blogs
                        </Link>

                        <div className="mb-12">
                            <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-6">
                                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                    <Calendar size={14} /> {dateString}
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                    <User size={14} /> {post.author}
                                </span>
                                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                    <Clock size={14} /> 5 min read
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
                                {post.title}
                            </h1>

                            <p className="text-xl text-gray-300 border-l-4 border-primary pl-6 py-2 italic bg-white/5 rounded-r-lg">
                                {post.excerpt}
                            </p>
                        </div>
                    </FadeUp>

                    <FadeIn delay={0.2} className="prose prose-invert prose-lg max-w-none prose-headings:text-white prose-a:text-primary hover:prose-a:text-primary/80 prose-strong:text-white prose-code:text-primary prose-code:bg-white/5 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-[#1e1e1e] prose-pre:border prose-pre:border-white/10">
                        <MDXRemote source={sanitizedContent} />
                    </FadeIn>
                </article>
            </main>

            <Footer />
        </div>
    );
}
