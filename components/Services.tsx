// "use client";

// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useRef } from "react";
// import { Brain, Code, Cloud, Database, Cpu, Rocket } from "lucide-react";

// gsap.registerPlugin(ScrollTrigger);

// const services = [
//     {
//         title: "MERN Stack",
//         icon: <Code className="w-10 h-10 mb-4 text-cyan-400" />,
//         items: ["MongoDB", "Express.js", "React", "Node.js"]
//     },
//     {
//         title: "MEAN Stack",
//         icon: <Code className="w-10 h-10 mb-4 text-purple-400" />,
//         items: ["MongoDB", "Express.js", "Angular", "Node.js"]
//     },
//     {
//         title: "Modern Frameworks",
//         icon: <Rocket className="w-10 h-10 mb-4 text-cyan-400" />,
//         items: ["Nest.js", "Next.js", "FastAPI", "Flask"]
//     },
//     {
//         title: "AI & ML",
//         icon: <Brain className="w-10 h-10 mb-4 text-purple-400" />,
//         items: ["Machine Learning", "RAG Systems", "AI Integration", "LLM Development"]
//     },
//     {
//         title: "System Design",
//         icon: <Cloud className="w-10 h-10 mb-4 text-cyan-400" />,
//         items: ["Scalable Architecture", "Microservices", "API Design", "Database Design"]
//     },
//     {
//         title: "Workflows & Automation",
//         icon: <Cpu className="w-10 h-10 mb-4 text-purple-400" />,
//         items: ["Process Automation", "CI/CD Pipelines", "Task Orchestration", "Integration"]
//     }
// ];

// export default function Services() {
//     const containerRef = useRef(null);

//     useGSAP(() => {
//         gsap.from(".service-card", {
//             scrollTrigger: {
//                 trigger: containerRef.current,
//                 start: "top 80%",
//             },
//             y: 50,
//             scale: 0.9,
//             opacity: 0,
//             duration: 0.8,
//             stagger: 0.1,
//             ease: "back.out(1.7)" // Adds a nice pop effect
//         });
//     }, { scope: containerRef });

//     return (
//         <section ref={containerRef} className="py-12 sm:py-16 md:py-24 bg-[#050511] relative">
//             <div className="container mx-auto px-4 sm:px-6">
//                 <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold mb-8 sm:mb-12 md:mb-16 text-center">
//                     <span className="block text-gray-400 text-sm sm:text-base md:text-lg uppercase tracking-widest mb-2 sm:mb-3 md:mb-4 font-normal">Technologies & Skills</span>
//                     What I Work With
//                 </h2>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
//                     {services.map((service, index) => (
//                         <div
//                             key={index}
//                             className="service-card group relative p-6 sm:p-7 md:p-8 rounded-xl sm:rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-cyan-500/50 transition-colors duration-300 hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-cyan-500/10 active:scale-[0.98] touch-manipulation"
//                         >
//                             <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl sm:rounded-2xl" />

//                             <div className="relative z-10">
//                                 <div className="scale-90 sm:scale-100">{service.icon}</div>
//                                 <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white group-hover:text-cyan-400 transition-colors">{service.title}</h3>
//                                 <ul className="space-y-1.5 sm:space-y-2">
//                                     {service.items.map((item, i) => (
//                                         <li key={i} className="text-sm sm:text-base text-gray-400 flex items-center gap-2">
//                                             <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-cyan-400 transition-colors shrink-0" />
//                                             {item}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }
