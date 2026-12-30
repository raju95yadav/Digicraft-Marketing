"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
    FaEnvelope,
    FaGithub,
    FaInstagram,
    FaLinkedinIn,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaWhatsapp,
} from "react-icons/fa";

const marketplaceLinks = [
    { name: "Home", path: "/" },
    { name: "All Products", path: "/products" },
    { name: "Hot Deals & Offers", path: "/offers" },
    { name: "About Us", path: "/about" },
    { name: "FAQ", path: "/faq" },
];

const categoryLinks = [
    { name: "E-Commerce Stores", path: "/products?q=ecommerce" },
    { name: "Business & SaaS", path: "/products?q=landing" },
    { name: "Portfolio Templates", path: "/products?q=portfolio" },
    { name: "Blog & CMS", path: "/products?q=blog" },
    { name: "Custom Solutions", path: "/products?q=custom" },
];

const serviceLinks = [
    {
        name: "Web Development",
        path: "https://www.digicraft.one/services/web-development",
        external: true,
    },
    {
        name: "Mobile App Development",
        path: "https://www.digicraft.one/services/mobile-app-development",
        external: true,
    },
    {
        name: "AI & ML Solutions",
        path: "https://www.digicraft.one/services/ai-ml",
        external: true,
    },
    {
        name: "Cloud & DevOps",
        path: "https://www.digicraft.one/services/cloud-computing",
        external: true,
    },
    {
        name: "Contact Support",
        path: "/contact",
        external: false,
    },
];

const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/digicraft-one",
        icon: FaGithub,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/company/digicraft-tech",
        icon: FaLinkedinIn,
    },
    {
        name: "Instagram",
        href: "https://www.instagram.com/digicraft_technologies",
        icon: FaInstagram,
    },
    {
        name: "WhatsApp",
        href: "https://api.whatsapp.com/send/?phone=%2B918299797516&text=Can+I+get+more+information+about+this+%3F&type=phone_number",
        icon: FaWhatsapp,
    },
    {
        name: "Email",
        href: "mailto:hello@digicraft.one",
        icon: FaEnvelope,
    },
];

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative overflow-hidden border-t border-indigo-500/20 bg-[#030712] pt-20 pb-10">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712] to-[#070b1e]/90" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.08)_0%,transparent_65%)]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 mb-14">
                    {/* Brand & Description */}
                    <div className="lg:col-span-4 space-y-4">
                        <Link
                            href="/"
                            className="group inline-flex items-center gap-3"
                        >
                            <Image
                                src="/logo.svg"
                                alt="DigiCraft Marketplace"
                                width={44}
                                height={44}
                                className="h-11 w-auto transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="text-xl font-bold text-white">
                                <span className="text-indigo-400">Digi</span>
                                Craft{" "}
                                <span className="text-sky-400 text-sm font-semibold">
                                    Marketplace
                                </span>
                            </span>
                        </Link>

                        <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                            Crafting production-ready pre-built software,
                            modern UI kits, and custom digital solutions built
                            to help teams launch faster.
                        </p>

                        <div className="space-y-0.5 text-xs text-slate-500">
                            <p>DigiCraft Innovation Private Limited</p>
                            <p>CIN: U62010UP2026PTC241890 • GST: 09AAMCD3672L1Z2</p>
                        </div>

                        {/* Social Media Icons */}
                        <div className="flex items-center gap-2.5 pt-2">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.name}
                                        whileHover={{ y: -3, scale: 1.05 }}
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-indigo-500/25 bg-[#0B1120] text-slate-400 transition-colors hover:border-sky-400/60 hover:text-sky-300"
                                    >
                                        <Icon size={16} />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Marketplace Links */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-sky-400">
                            Marketplace
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {marketplaceLinks.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.path}
                                        className="inline-block text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-sky-300"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Product Categories */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-sky-400">
                            Categories
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {categoryLinks.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.path}
                                        className="inline-block text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-sky-300"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services & Support */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-sky-400">
                            Services &amp; Support
                        </h3>
                        <ul className="space-y-3 text-sm">
                            {serviceLinks.map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.path}
                                        target={
                                            item.external ? "_blank" : undefined
                                        }
                                        rel={
                                            item.external
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        className="inline-block text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-sky-300"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-sky-400">
                            Contact
                        </h3>
                        <div className="space-y-3 text-sm text-slate-400">
                            <div className="flex items-start gap-2">
                                <FaMapMarkerAlt className="mt-1 h-3.5 w-3.5 shrink-0 text-sky-400" />
                                <span className="text-xs leading-relaxed">
                                    Jamui, Chunar, Mirzapur, Uttar Pradesh,
                                    India - 231304
                                </span>
                            </div>
                            <Link
                                href="tel:+918299797516"
                                className="flex items-center gap-2 text-xs transition-colors hover:text-sky-300"
                            >
                                <FaPhoneAlt className="h-3 w-3 shrink-0 text-sky-400" />
                                +91 82997 97516
                            </Link>
                            <Link
                                href="tel:+916203785043"
                                className="flex items-center gap-2 text-xs transition-colors hover:text-sky-300"
                            >
                                <FaPhoneAlt className="h-3 w-3 shrink-0 text-sky-400" />
                                +91 62037 85043
                            </Link>
                            <Link
                                href="mailto:hello@digicraft.one"
                                className="flex items-center gap-2 text-xs transition-colors hover:text-sky-300"
                            >
                                <FaEnvelope className="h-3 w-3 shrink-0 text-sky-400" />
                                hello@digicraft.one
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="mb-8 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

                {/* Bottom Bar: Copyright + Policies + Back to Top */}
                <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-400 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} DigiCraft Innovation Pvt.
                        Ltd. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-5">
                        <Link
                            href="/privacy-policy"
                            className="transition-colors hover:text-sky-400"
                        >
                            Privacy Policy
                        </Link>
                        <Link
                            href="/terms"
                            className="transition-colors hover:text-sky-400"
                        >
                            Terms &amp; Conditions
                        </Link>
                        <Link
                            href="/faq"
                            className="transition-colors hover:text-sky-400"
                        >
                            Refund Policy
                        </Link>
                        <Link
                            href="/terms#license"
                            className="transition-colors hover:text-sky-400"
                        >
                            License Policy
                        </Link>
                    </div>

                    <motion.button
                        type="button"
                        onClick={scrollToTop}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        aria-label="Back to top"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-indigo-500/30 bg-[#0B1120] px-3.5 py-1.5 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:bg-indigo-500/15"
                    >
                        <span>Back to top</span>
                        <ArrowUp className="h-3.5 w-3.5" />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
