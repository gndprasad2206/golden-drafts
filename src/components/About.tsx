"use client";

import { motion } from "framer-motion";
import { Award, Camera, Users, Star } from "lucide-react";

const stats = [
    { icon: Award, label: "Years Experience", value: "11+" },
    { icon: Star, label: "Rating", value: "5.0" },
    { icon: Camera, label: "Projects Done", value: "500+" },
    { icon: Users, label: "Happy Clients", value: "450+" },
];

export default function About() {
    return (
        <section id="about" className="py-24 bg-black relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">
                            The Story
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
                            Capturing the <span className="text-gold">Art of Life</span> Since 2015
                        </h2>
                        <p className="text-white/70 text-lg mb-8 leading-relaxed">
                            Based in Kukatpally, Hyderabad, The Golden Drafts has been a pioneer in high-end wedding and cinematic photography for over a decade. Our mission is to capture not just images, but the raw emotions and the soul of your special moments.
                        </p>
                        <p className="text-white/70 text-lg mb-10 leading-relaxed">
                            We specialize in creating a cinematic experience that tells your unique story through our lenses. With an eye for detail and a passion for excellence, we ensure every frame is a masterpiece.
                        </p>

                        <div className="grid grid-cols-2 gap-8">
                            {stats.map((stat, i) => (
                                <div key={i} className="flex flex-col">
                                    <span className="text-3xl font-serif font-bold text-gold mb-1">
                                        {stat.value}
                                    </span>
                                    <span className="text-white/50 text-sm uppercase tracking-wider">
                                        {stat.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] relative rounded-2xl overflow-hidden gold-border">
                            <img
                                src="https://images.jdmagicbox.com//v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-78dlbga37d.jpg?w=3840&q=75"
                                alt="Photographer at work - The Golden Drafts"
                                className="object-cover w-full h-full"
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/10 rounded-full blur-3xl -z-10" />
                        <div className="absolute -top-6 -left-6 w-48 h-48 bg-gold/10 rounded-full blur-3xl -z-10" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
