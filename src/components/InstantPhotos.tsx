"use client";

import { motion } from "framer-motion";
import { Zap, Share2, Smartphone } from "lucide-react";

export default function InstantPhotos() {
    return (
        <section className="py-24 bg-gradient-to-b from-[#050505] to-black overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="flex-1"
                    >
                        <div className="flex items-center gap-2 text-gold mb-6">
                            <Zap size={24} className="animate-pulse" />
                            <span className="uppercase tracking-[0.3em] text-sm font-bold">
                                Introducing
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                            Live <span className="text-gold">Instant</span> Photos
                        </h2>
                        <p className="text-white/70 text-lg mb-10 leading-relaxed max-w-xl">
                            Don't wait weeks for your event photos. With our cutting-edge AI-driven real-time sharing, guests can view and download their photos instantly during the event.
                        </p>

                        <ul className="space-y-6">
                            {[
                                {
                                    icon: Smartphone,
                                    title: "Real-time Access",
                                    text: "Scan a QR code and see your photos as they are clicked.",
                                },
                                {
                                    icon: Zap,
                                    title: "Fast & Modern",
                                    text: "Instant AI sorting makes finding your photos effortless.",
                                },
                                {
                                    icon: Share2,
                                    title: "Social Ready",
                                    text: "Share your professional shots on social media instantly.",
                                },
                            ].map((item, i) => (
                                <li key={i} className="flex gap-4">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                                        <item.icon size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white mb-1">{item.title}</h4>
                                        <p className="text-white/50 text-sm">{item.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-12 px-10 py-5 bg-gold text-black font-bold rounded-full shadow-lg shadow-gold/20"
                        >
                            Try Instant Photos
                        </motion.button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, rotate: 10, scale: 0.8 }}
                        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="flex-1 relative"
                    >
                        <div className="relative z-10 mx-auto max-w-[300px] border-[8px] border-bg-card rounded-[40px] overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1510511459019-5dee9954889c?auto=format&fit=crop&q=80&w=600"
                                alt="Phone displaying instant photos"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Background decorative glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gold/20 rounded-full blur-[100px] -z-10 animate-pulse" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
