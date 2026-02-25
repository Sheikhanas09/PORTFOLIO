"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import { ArrowRight, Mail, MapPin, Phone, MessageCircle, Loader2, CheckCircle2, XCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
    const containerRef = useRef(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear status message when user starts typing
        if (submitStatus.type) {
            setSubmitStatus({ type: null, message: '' });
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        
        // Reset status
        setSubmitStatus({ type: null, message: '' });

        // Client-side validation
        if (!formData.firstName.trim() || !formData.lastName.trim() || !formData.email.trim() || !formData.message.trim()) {
            setSubmitStatus({ type: 'error', message: 'Please fill in all fields.' });
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setSubmitStatus({ type: 'error', message: 'Please enter a valid email address.' });
            return;
        }

        setIsSubmitting(true);

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok && data.success) {
                setSubmitStatus({ type: 'success', message: 'Message sent successfully! I\'ll get back to you soon.' });
                // Reset form
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    message: ''
                });
            } else {
                setSubmitStatus({ type: 'error', message: data.error || 'Failed to send message. Please try again.' });
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus({ type: 'error', message: 'An unexpected error occurred. Please try again later.' });
        } finally {
            setIsSubmitting(false);
        }
    };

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
                                    <a href="mailto:zaryabanwar222@gmail.com" className="text-gray-400 text-xs sm:text-sm hover:text-white transition-colors break-all">sheikhanass9001@gmail.com</a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 flex items-center justify-center text-green-400 shrink-0 border border-zinc-800">
                                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1 text-sm sm:text-base">WhatsApp</h4>
                                    <a href="https://wa.me/923354658304" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-xs sm:text-sm hover:text-white transition-colors break-all">+92 3143228399</a>
                                </div>
                            </div>

                            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-zinc-900 flex items-center justify-center text-purple-400 shrink-0 border border-zinc-800">
                                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white mb-1 text-sm sm:text-base">Location</h4>
                                    <p className="text-gray-400 text-xs sm:text-sm">Available for remote & onsite work</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form bg-white/5 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-colors duration-500">
                        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-xs sm:text-sm font-medium text-gray-400">First Name</label>
                                    <input 
                                        id="firstName"
                                        name="firstName"
                                        type="text" 
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed" 
                                        placeholder="John"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-xs sm:text-sm font-medium text-gray-400">Last Name</label>
                                    <input 
                                        id="lastName"
                                        name="lastName"
                                        type="text" 
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        required
                                        disabled={isSubmitting}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed" 
                                        placeholder="Doe"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-xs sm:text-sm font-medium text-gray-400">Email Address</label>
                                <input 
                                    id="email"
                                    name="email"
                                    type="email" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed" 
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-xs sm:text-sm font-medium text-gray-400">Message</label>
                                <textarea 
                                    id="message"
                                    name="message"
                                    rows={4} 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    disabled={isSubmitting}
                                    className="w-full bg-black/50 border border-white/10 rounded-lg sm:rounded-xl px-4 py-3 text-sm sm:text-base text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed" 
                                    placeholder="Tell me about your project..."
                                />
                            </div>

                            {submitStatus.type && (
                                <div className={`flex items-center gap-2 p-3 rounded-lg text-sm ${
                                    submitStatus.type === 'success' 
                                        ? 'bg-green-500/10 border border-green-500/30 text-green-400' 
                                        : 'bg-red-500/10 border border-red-500/30 text-red-400'
                                }`}>
                                    {submitStatus.type === 'success' ? (
                                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                                    ) : (
                                        <XCircle className="w-4 h-4 shrink-0" />
                                    )}
                                    <span>{submitStatus.message}</span>
                                </div>
                            )}

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full bg-white text-black font-bold py-3.5 sm:py-4 rounded-lg sm:rounded-xl hover:bg-cyan-400 active:bg-cyan-500 transition-colors flex items-center justify-center gap-2 text-sm sm:text-base min-h-[48px] touch-manipulation disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        Send Message
                                        <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
