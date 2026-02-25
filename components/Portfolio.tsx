"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Egg Sphere",
        category: "Full Stack Application",
        description: "A complete full-stack dashboard built to manage customers, orders, and inventory efficiently. The system includes secure login and sign-up authentication, real-time data handling, and a modern, responsive user interface. It also provides reporting features to help track business performance and inventory status",
        image: "/portfolio-interface.png",
        url: "https://eggs-dashboard.netlify.app/",
        tech: "React.js, Tailwind, Supabase,"
    },
    {
        title: "Saleto Workspace",
        category: "Email Platform",
        description: "Personalized email webapp providing full control over emails with tracking capabilities. Integrated with Mailcow, Postfix, IMAP, and Dovecot. Uses Celery for background tasks.",
        image: "/portfolio-blockchain.png",
        url: "https://workspace.saleto.com/",
        tech: "Angular, Django, Postfix, IMAP, Redis, Celery, Tailwind CSS, PostgreSQL, MongoDB"
    },
    {
        title: "BlissChat Live",
        category: "Real-time Communication",
        description: "A live social chat platform that lets users connect through real-time messaging and video interactions. Designed for spontaneous conversations and social discovery.",
        image: "/portfolio-tech.png",
        url: "https://blisschat.live/",
        tech: "React, Node.js, Webflow, Tailwind CSS, PostgreSQL"
    },
    {
        title: "Divert2Explore",
        category: "Geoscience Platform",
        description: "A next-generation geoscience and exploration platform empowering industries with advanced subsurface analysis, data-driven insights, and sustainable geothermal solutions.",
        image: "/portfolio-interface.png",
        url: "https://www.divert2explore.eu/",
        tech: "Advanced Geoscience Technology"
    },
    {
        title: "CalStudio",
        category: "AI Platform",
        description: "An AI chatbot and app builder platform that lets users design, deploy, and monetize AI-powered apps with support for multiple LLMs (GPT-4, Claude, Llama, Grok).",
        image: "/portfolio-blockchain.png",
        url: "https://calstudio.com/?ref=pmfm",
        tech: "Node.js, Express, Svelte, Tailwind CSS, PostgreSQL"
    },
    {
        title: "AllBooked",
        category: "Workforce Management",
        description: "A cloud-based workforce management platform offering staff scheduling, time-tracking, payroll, invoicing, and integrated communication tools for businesses of all sizes.",
        image: "/portfolio-tech.png",
        url: "https://allbooked.co.uk/",
        tech: "React, Node.js, PostgreSQL, Tailwind CSS, JavaScript"
    }
];

export default function Portfolio() {
    const containerRef = useRef(null);
    const horizontalRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const cards = gsap.utils.toArray(".project-card");

        cards.forEach((card: any, index) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
                x: index % 2 === 0 ? -50 : 50, // Alternate left/right slide
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-12 sm:py-16 md:py-24 bg-[#050511] relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="mb-8 sm:mb-12 md:mb-16">
                    <div>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-2 sm:mb-3 md:mb-4">Featured Projects</h2>
                        <p className="text-sm sm:text-base text-gray-400">Showcasing my work and expertise.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
                    {projects.map((project, index) => (
                        <a
                            key={index}
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-card group relative aspect-[4/3] bg-zinc-900 rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800 active:scale-[0.98] touch-manipulation"
                        >
                            {/* Placeholder Gradient/Image */}
                            <div className="absolute inset-0 group-hover:scale-105 group-active:scale-100 transition-transform duration-700">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover opacity-80 group-hover:opacity-60 transition-opacity duration-700"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050511] via-[#050511]/40 to-transparent" />
                            </div>

                            <div className="absolute inset-0 p-4 sm:p-6 md:p-8 flex flex-col justify-end bg-gradient-to-t from-black/95 via-black/80 to-transparent">
                                <span className="text-cyan-400 text-xs sm:text-sm font-medium tracking-wider mb-1 sm:mb-2">{project.category}</span>
                                <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">{project.title}</h3>
                                <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-xl line-clamp-2 sm:line-clamp-3 mb-2">{project.description}</p>
                                {project.tech && (
                                    <p className="text-xs text-gray-500 line-clamp-1 sm:line-clamp-2 mb-1">{project.tech}</p>
                                )}

                                <div className="absolute top-4 sm:top-6 md:top-8 right-4 sm:right-6 md:right-8 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

