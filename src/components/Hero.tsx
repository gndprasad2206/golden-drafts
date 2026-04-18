"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.jdmagicbox.com//v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-mx6pzy62ng.jpg?w=3840&q=75"
                    alt="Cinematic Wedding Photography by The Golden Drafts"
                    fill
                    priority
                    className="object-cover scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <span className="text-gold uppercase tracking-[0.5em] text-sm mb-4 block font-medium">
                        Est. 2015 • Professional Studio
                    </span>
                    <h1 className="text-5xl md:text-8xl font-serif font-bold mb-6 leading-tight">
                        The Golden <br />
                        <span className="gold-gradient">Drafts</span>
                    </h1>
                    <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
                        11+ Years of capturing timeless moments. We turn your emotions into
                        cinematic masterpieces that last a lifetime.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.a
                            href="#portfolio"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-gold text-black font-bold rounded-full transition-shadow hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]"
                        >
                            View Portfolio
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-transparent border border-white/20 hover:border-white/40 backdrop-blur-sm text-white font-bold rounded-full transition-all"
                        >
                            Contact Now
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] uppercase tracking-widest">Scroll</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ChevronDown size={20} />
                </motion.div>
            </motion.div>
        </section>
    );
}
