export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/10 pt-12 sm:pt-16 md:pt-20 pb-8 sm:pb-10">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-14 md:mb-16">
                    <div className="col-span-1 sm:col-span-2 lg:col-span-2">
                        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">
                            ZARYAB<span className="text-cyan-400">ANWAR</span>
                        </h2>
                        <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-md">
                            Full Stack Engineer with 3 years of experience building scalable web applications and AI-powered solutions. 
                            Passionate about creating intelligent, efficient systems.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4 sm:mb-6 uppercase tracking-wider text-xs sm:text-sm">Quick Links</h3>
                        <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-400">
                            <li><a href="#about" className="hover:text-cyan-400 transition-colors touch-manipulation">About</a></li>
                            <li><a href="#skills" className="hover:text-cyan-400 transition-colors touch-manipulation">Skills</a></li>
                            <li><a href="#projects" className="hover:text-cyan-400 transition-colors touch-manipulation">Projects</a></li>
                            <li><a href="#contact" className="hover:text-cyan-400 transition-colors touch-manipulation">Contact</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-bold mb-4 sm:mb-6 uppercase tracking-wider text-xs sm:text-sm">Contact</h3>
                        <ul className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-gray-400">
                            <li><a href="mailto:zaryabanwar222@gmail.com" className="hover:text-cyan-400 transition-colors break-all touch-manipulation">zaryabanwar222@gmail.com</a></li>
                            <li>Available for remote work</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
                    <p className="text-gray-500 text-xs text-center sm:text-left">© 2025 Zaryab Anwar. All rights reserved.</p>
                    <div className="flex gap-4 sm:gap-6">
                        <a href="https://github.com/ZaryabKhan222" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors text-xs touch-manipulation">GitHub</a>
                        <a href="https://www.linkedin.com/in/zaryab-anwar-758053293/" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors text-xs touch-manipulation">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
