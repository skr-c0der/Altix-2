import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/ui/Hero";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ScrollShowcase } from "@/components/ui/ScrollShowcase";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/ScrollAnimations";
import { AntigravitySection } from "@/components/antigravity/AntigravitySection";
import { ChatShowcase } from "@/components/ui/ChatShowcase";
import { WhatsAppCTA } from "@/components/ui/WhatsAppCTA";
import { PromoBanner } from "@/components/ui/PromoBanner";
import { BookingCTA } from "@/components/ui/BookingCTA";
import { ExpertiseSection } from "@/components/ui/ExpertiseSection";
import { ClientsSection } from "@/components/ui/ClientsSection";
import { TestimonialsSection } from "@/components/ui/TestimonialsSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-grow">
        <Hero />

        {/* Clients Section */}
        <ClientsSection />

        {/* Antigravity Robot Section */}
        <AntigravitySection />

        {/* Scroll Showcase */}
        <ScrollShowcase />

        {/* Services Teaser */}
        {/* Expertise Section */}
        <ExpertiseSection />

        {/* Chat Showcase Section */}
        <ChatShowcase />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* WhatsApp CTA Section */}
        <WhatsAppCTA />

        {/* Promo Banner Section */}
        <PromoBanner />

        {/* CTA Section */}
        {/* CTA Section */}
        <BookingCTA />
      </main>

      <Footer />
    </div>
  );
}
