"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const photos = [
    {
        url: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-w76nvlkmv5.jpg?imwidth=463.3333333333333",
        category: "Wedding",
    },
    {
        url: "https://images.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-s1bbygycyn-250.jpg",
        category: "Pre-Wedding",
    },
    {
        url: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-qw9k4d9pzg.jpg?imwidth=463.3333333333333",
        category: "Cinematic",
    },
    {
        url: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-pmkni64apn.jpg?imwidth=463.3333333333333",
        category: "Event",
    },
    {
        url: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-mnn06u1u7w.jpg?imwidth=463.3333333333333",
        category: "Wedding",
    },
    {
        url: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-jo6bdazc61.jpg?imwidth=463.3333333333333",
        category: "Fashion",
    },
];

export default function Portfolio() {
    const [filter, setFilter] = useState("All");

    return (
        <section id="portfolio" className="py-24 bg-black">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
                    <div>
                        <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">
                            Our Portfolio
                        </span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold">
                            Moments <span className="text-gold">Frozen</span> in Time
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative aspect-[4/5] overflow-hidden rounded-xl cursor-pointer group"
                        >
                            <img
                                src={photo.url}
                                alt={`Portfolio ${index}`}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                                <div>
                                    <span className="text-gold text-xs uppercase tracking-[0.2em] mb-2 block animate-slide-up">
                                        {photo.category}
                                    </span>
                                    <p className="text-white font-serif text-xl font-bold animate-slide-up delay-100">
                                        Capturing Essence
                                    </p>
                                </div>
                            </div>
                            <div className="absolute inset-0 border-0 group-hover:border-[16px] border-white/5 transition-all duration-500" />
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <button className="px-10 py-4 bg-transparent border border-gold/50 text-gold hover:bg-gold hover:text-black font-bold rounded-full transition-all duration-300">
                        LOAD MORE
                    </button>
                </div>
            </div>
        </section>
    );
}
