"use client";
import CategoryDealShortcuts from "@/components/CategoryDealShortcuts";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HotDeals from "@/components/HotDeals";
import Navbar from "@/components/Navbar";
import NewsletterCTA from "@/components/NewsletterCTA";
import Platforms from "@/components/Platforms";
import Testimonials from "@/components/Testimonials";
import TopPicks from "@/components/TopPicks";
import TrustSection from "@/components/TrustSection";
import { motion, useScroll, useTransform } from "framer-motion";

const GradientOrbs = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl" />
    </div>
);

const GridBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div
            className="absolute inset-0"
            style={{
                backgroundImage: `linear-gradient(90deg, rgba(99,102,241,0.1) 1px, transparent 1px),
                         linear-gradient(rgba(99,102,241,0.1) 1px, transparent 1px)`,
                backgroundSize: "4rem 4rem",
            }}
        />
    </div>
);


export default function Home() {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <main className="relative bg-[#030712]">
            <motion.div
                className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06)_0%,transparent_100%)]"
                style={{ y }}
            />
            <GradientOrbs />
            <GridBackground />

            <div className="relative">
                <Navbar />
                <div className="relative">
                    <Hero />
                    <CategoryDealShortcuts />
                    <HotDeals />
                    <TopPicks />
                    <Platforms />
                    <Testimonials />
                    <TrustSection />
                    <NewsletterCTA />
                    <Footer />
                </div>
            </div>
        </main>
    );
}
