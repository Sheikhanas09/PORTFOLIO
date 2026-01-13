"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const containerRef = useRef(null);

    useGSAP(() => {
        gsap.from(".about-text", {
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
        });
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-12 sm:py-16 md:py-20 relative overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
                <h2 className="about-text text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 sm:mb-8 md:mb-12 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-600">
                    About Me
                </h2>

                <div className="space-y-4 sm:space-y-5 md:space-y-6 text-base sm:text-lg text-gray-300 leading-relaxed">
                    <p className="about-text">
                        I'm a passionate Full Stack Engineer with 3 years of hands-on experience building scalable web applications and AI-powered solutions. 
                        I thrive on solving complex problems and turning ideas into reality through clean, efficient code.
                    </p>
                    <p className="about-text">
                        My expertise spans across the entire development stack - from crafting responsive frontends with React and Next.js, 
                        to building robust backends with Node.js, Nest.js, FastAPI, and Flask. I'm particularly passionate about AI/ML integration, 
                        RAG systems, and designing scalable architectures that can grow with your business.
                    </p>
                    <p className="about-text">
                        When I'm not coding, I'm constantly learning about new technologies, system design patterns, and workflow automation techniques 
                        to stay at the forefront of the ever-evolving tech landscape.
                    </p>
                </div>

                <div className="mt-12 sm:mt-16 md:mt-20 border-t border-gray-800 pt-8 sm:pt-10">
                    <h3 className="about-text text-base sm:text-lg md:text-xl uppercase tracking-widest text-gray-500 mb-6 sm:mb-8">Core Expertise</h3>
                    <div className="about-text grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">MERN Stack</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">MEAN Stack</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">AI/ML & RAG</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">System Design</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
