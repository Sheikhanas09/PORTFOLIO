"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Close mobile menu if open
            setIsOpen(false);
            
            // Calculate offset for navbar height
            const navHeight = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - navHeight;
            
            // Smooth scroll using GSAP ScrollToPlugin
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

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md py-3 sm:py-4 border-b border-white/10" : "bg-transparent py-4 sm:py-6"
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
                <Link href="/" className="text-xl sm:text-2xl font-bold tracking-tighter text-white">
                    MUHAMMAD <span className="text-cyan-400">&nbsp;ANAS</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {[
                        { name: "About", path: "#about" },
                        { name: "Skills", path: "#skills" },
                        { name: "Projects", path: "#projects" },
                        { name: "Contact", path: "#contact" },
                    ].map((item) => (
                        <a
                            key={item.name}
                            href={item.path}
                            onClick={(e) => handleSmoothScroll(e, item.path)}
                            className="text-sm font-medium text-gray-300 hover:text-white transition-colors uppercase tracking-widest relative group cursor-pointer"
                        >
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button 
                    onClick={toggleMenu} 
                    className="lg:hidden text-white p-2 -mr-2 touch-manipulation active:opacity-70 transition-opacity"
                    aria-label="Toggle menu"
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu Overlay */}
                {isOpen && (
                    <div className="fixed inset-0 top-0 bg-black/98 backdrop-blur-xl z-40 lg:hidden pt-20 px-6 pb-8 flex flex-col gap-6">
                        {[
                            { name: "About", path: "#about" },
                            { name: "Skills", path: "#skills" },
                            { name: "Projects", path: "#projects" },
                            { name: "Contact", path: "#contact" },
                        ].map((item, index) => (
                            <a
                                key={item.name}
                                href={item.path}
                                onClick={(e) => handleSmoothScroll(e, item.path)}
                                className="text-2xl font-bold text-white hover:text-cyan-400 transition-colors cursor-pointer py-3 touch-manipulation active:opacity-70"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
}
