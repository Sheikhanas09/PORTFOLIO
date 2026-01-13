"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import NeuralBackground from "./NeuralBackground";
import AnimatedCounter from "./AnimatedCounter";
import { ArrowRight, Code2, Users, Rocket } from "lucide-react";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export default function Hero() {
    const containerRef = useRef(null);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const navHeight = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navHeight;
            
            gsap.to(window, {
                duration: 1.2,
                scrollTo: {
                    y: offsetPosition,
                    autoKill: false
                },
                ease: "power3.inOut"
            });
        }
    };

    useGSAP(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-title", {
            y: 80,
            opacity: 0,
            duration: 1,
            delay: 0.3,
        });

        tl.from(".hero-subtitle", {
            y: 40,
            opacity: 0,
            duration: 0.8,
        }, "-=0.5");

        tl.from(".hero-description", {
            y: 30,
            opacity: 0,
            duration: 0.8,
        }, "-=0.4");

        tl.from(".hero-stats", {
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.15,
        }, "-=0.3");

        tl.from(".hero-cta", {
            y: 20,
            opacity: 0,
            duration: 0.6,
        }, "-=0.2");

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-16">
            <NeuralBackground />

            {/* Subtle Gradient Glow */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[200px] sm:h-[300px] md:h-[400px] bg-cyan-500/10 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px] pointer-events-none" />

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-6xl py-8 sm:py-12">

                {/* Main Headline */}
                <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold tracking-tight mb-3 sm:mb-4 md:mb-6 leading-tight">
                    <span className="block text-white mb-1 sm:mb-2">
                        Zaryab Anwar
                    </span>
                    <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
                        Full Stack Engineer
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="hero-subtitle text-base sm:text-lg md:text-xl lg:text-2xl text-gray-400 mb-4 sm:mb-6 md:mb-8 max-w-3xl mx-auto font-light px-2 sm:px-4 leading-relaxed">
                    3 Years of Experience Building Scalable Web Applications & AI Solutions
                </p>

                {/* Description */}
                <p className="hero-description text-sm sm:text-base md:text-lg text-gray-500 max-w-2xl mx-auto mb-8 sm:mb-12 md:mb-16 leading-relaxed px-2 sm:px-4">
                    Specialized in MERN, MEAN, Nest.js, Next.js, FastAPI, Flask, AI/ML, RAG, System Design, and Workflow Automation.
                    Passionate about creating intelligent, scalable solutions that solve real-world problems.
                </p>

                {/* Statistics - Clean and Professional */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16 max-w-4xl mx-auto px-2 sm:px-4">
                    <div className="hero-stats bg-zinc-900/40 sm:bg-zinc-900/20 md:bg-transparent p-4 sm:p-6 md:p-0 rounded-xl border border-zinc-800/50 sm:border-0">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Code2 className="w-5 h-5 sm:w-5 sm:h-5 text-cyan-400" />
                            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                <AnimatedCounter value={3} suffix="+" />
                            </div>
                        </div>
                        <p className="text-gray-500 text-xs sm:text-sm">Years Experience</p>
                    </div>

                    <div className="hero-stats bg-zinc-900/40 sm:bg-zinc-900/20 md:bg-transparent p-4 sm:p-6 md:p-0 rounded-xl border border-zinc-800/50 sm:border-0">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Rocket className="w-5 h-5 sm:w-5 sm:h-5 text-blue-400" />
                            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                <AnimatedCounter value={20} suffix="+" />
                            </div>
                        </div>
                        <p className="text-gray-500 text-xs sm:text-sm">Projects Completed</p>
                    </div>

                    <div className="hero-stats bg-zinc-900/40 sm:bg-zinc-900/20 md:bg-transparent p-4 sm:p-6 md:p-0 rounded-xl border border-zinc-800/50 sm:border-0">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Users className="w-5 h-5 sm:w-5 sm:h-5 text-cyan-400" />
                            <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                <AnimatedCounter value={15} suffix="+" />
                            </div>
                        </div>
                        <p className="text-gray-500 text-xs sm:text-sm">Technologies</p>
                    </div>
                </div>

                {/* CTA Buttons - Professional, touch-friendly */}
                <div className="hero-cta flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 px-4 sm:px-0">
                    <a
                        href="#contact"
                        onClick={(e) => handleSmoothScroll(e, "#contact")}
                        className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base bg-white text-black font-semibold rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-all duration-200 touch-manipulation cursor-pointer min-h-[48px]"
                    >
                        Get In Touch
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <a
                        href="#projects"
                        onClick={(e) => handleSmoothScroll(e, "#projects")}
                        className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 text-sm sm:text-base bg-transparent text-white font-semibold rounded-lg border-2 border-gray-700 hover:border-gray-500 hover:bg-white/5 active:bg-white/10 transition-all duration-200 touch-manipulation cursor-pointer min-h-[48px]"
                    >
                        View Projects
                    </a>
                </div>

            </div>
        </section>
    );
}
