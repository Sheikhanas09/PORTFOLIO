"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { ArrowRight, Mail, MapPin, Phone, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const containerRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse",
            }
        });

        tl.from(".contact-content > *", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out"
        });

        tl.from(".contact-form", {
            x: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.6");

    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[200px] sm:w-[300px] md:w-[500px] h-[200px] sm:h-[300px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 left-0 w-[200px] sm:w-[300px] md:w-[500px] h-[200px] sm:h-[300px] md:h-[500px] bg-purple-500/10 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start lg:items-center">
                    <div className="contact-content">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 md:mb-8 leading-tight">
                            Let's work <br />
                            <span className="text-cyan-400">together</span>
                        </h2>
                        <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 sm:mb-10 md:mb-12 max-w-md leading-relaxed">
                            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                        </p>

                        <div className="space-y-4 sm:space-y-5 md:space-y-6">
                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 flex items-center justify-center text-cyan-400 shrink-0 border border-zinc-800">
                                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1 text-sm sm:text-base">Email Me</h4>
                                    <a href="mailto:zaryabanwar222@gmail.com" className="text-gray-400 text-xs sm:text-sm hover:text-white transition-colors break-all">zaryabanwar222@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 flex items-center justify-center text-green-400 shrink-0 border border-zinc-800">
                                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1 text-sm sm:text-base">WhatsApp</h4>
                                    <a href="https://wa.me/923354658304" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-xs sm:text-sm hover:text-white transition-colors break-all">+92 335 4658304</a>
                                </div>
                            </div>

                            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 flex items-center justify-center text-purple-400 shrink-0 border border-zinc-800">
                                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1 text-sm sm:text-base">Location</h4>
                                    <p className="text-gray-400 text-xs sm:text-sm">Available for remote work</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form bg-white/5 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-colors duration-500">
                        <form className="space-y-4 sm:space-y-5 md:space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs sm:text-sm font-medium text-gray-400">First Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors touch-manipulation" 
                                        placeholder="John"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs sm:text-sm font-medium text-gray-400">Last Name</label>
                                    <input 
                                        type="text" 
                                        className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors touch-manipulation" 
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs sm:text-sm font-medium text-gray-400">Email Address</label>
                                <input 
                                    type="email" 
                                    className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors touch-manipulation" 
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs sm:text-sm font-medium text-gray-400">Message</label>
                                <textarea 
                                    rows={4} 
                                    className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none touch-manipulation" 
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            <button 
                                type="submit" 
                                className="w-full bg-white text-black font-bold py-3.5 sm:py-4 rounded-lg sm:rounded-xl hover:bg-cyan-400 active:bg-cyan-500 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base min-h-[48px] touch-manipulation"
                            >
                                Send Message
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
