"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
    {
        name: "Aditya & Priya",
        text: "The Golden Drafts captured our wedding so beautifully. Every time we look at the photos, we relive the emotions. Highly recommend their cinematic approach!",
        rating: 5,
    },
    {
        name: "Sandeep Rao",
        text: "Professionalism at its best. They were invisible during the event but captured every single detail. The instant photo sharing was a hit among our guests!",
        rating: 5,
    },
    {
        name: "Sneha Reddy",
        text: "The best photography team in Hyderabad! Their eye for detail and the gold-standard editing they provide is unmatched in the industry.",
        rating: 5,
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-black relative">
            <div className="container mx-auto px-6 text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">
                        Testimonials
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        Hear from Our <span className="text-gold">Clients</span>
                    </h2>
                    <div className="flex justify-center gap-1 text-gold mb-8">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={20} fill="#d4af37" />
                        ))}
                    </div>
                </motion.div>
            </div>

            <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
                {reviews.map((review, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="p-10 bg-bg-card border border-white/5 rounded-2xl relative group hover:border-gold/30 transition-all duration-500"
                    >
                        <div className="absolute top-6 right-8 text-gold/20 group-hover:text-gold/40 transition-colors">
                            <Quote size={40} />
                        </div>
                        <p className="text-white/70 italic mb-8 relative z-10 leading-relaxed">
                            "{review.text}"
                        </p>
                        <div>
                            <h4 className="font-bold text-white mb-1">{review.name}</h4>
                            <div className="flex gap-1">
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={12} fill="#d4af37" className="text-gold" />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
