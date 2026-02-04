
import SocialMediaContent from "./content";

export const metadata = {
    title: "AI-Powered Social Media Growth & Marketing | Altix Codeit",
    description: "Scale your brand with Altix Codeit's AI-driven social media strategies. Increase reach, engagement, and leads with data-backed content automation and analytics.",
    keywords: ["Social Media Marketing", "AI Content Creation", "Social Growth Engine", "Digital Marketing Agency", "Brand Scaling", "Influencer Marketing"],
    openGraph: {
        title: "AI-Powered Social Media Growth | Altix Codeit",
        description: "Dominate your niche with real-time analytics and automated content scaling.",
        url: "https://altixcodeit.com/social-media",
        siteName: "Altix Codeit",
        images: [
            {
                url: "/social-media-og.jpg",
                width: 1200,
                height: 630,
                alt: "Altix Codeit Social Media Growth Dashboard",
            },
        ],
        locale: "en_US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "AI-Powered Social Media Growth | Altix Codeit",
        description: "Scale your brand with AI-driven social strategies.",
    },
};

export default function SocialMediaPage() {
    return <SocialMediaContent />;
}
