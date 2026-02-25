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
                       Hi, I’m Muhammad Anas, a passionate Frontend Developer with 6 months of professional experience in creating responsive and interactive web applications. I specialize in transforming design ideas into seamless user experiences using React, Tailwind CSS, and JavaScript. I actively use and explore modern AI tools to streamline development, enhance productivity, and stay ahead in the rapidly evolving tech landscape.
                    </p>
                    <p className="about-text">
                       I am also highly skilled in Figma, where I create pixel-perfect designs and prototypes that translate flawlessly into functional web applications. In addition to my development work, I serve as the Team Lead at NCSS, leading a talented group of Event Management.
                    </p>
                    <p className="about-text">
                       I enjoy crafting modern, clean interfaces, exploring innovative tools, and continuously learning new technologies to deliver impactful, user-focused solutions.
                    </p>
                </div>

                <div className="mt-12 sm:mt-16 md:mt-20 border-t border-gray-800 pt-8 sm:pt-10">
                    <h3 className="about-text text-base sm:text-lg md:text-xl uppercase tracking-widest text-gray-500 mb-6 sm:mb-8">Core Expertise</h3>
                    <div className="about-text grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">HTML5</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">CSS3</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">JavaScript</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">React.js</div>
                        <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-400">Next.js</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
