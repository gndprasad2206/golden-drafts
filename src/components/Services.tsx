"use client";

import { motion } from "framer-motion";
import { Camera, Video, Users, Heart } from "lucide-react";

const services = [
    {
        title: "Wedding Photography",
        description: "Capturing every emotional moment of your big day with a cinematic and artistic touch.",
        icon: Heart,
        image: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-7wigqyp6z0.jpg?imwidth=463.3333333333333",
    },
    {
        title: "Pre-Wedding Shoots",
        description: "Creating romantic stories in stunning locations before you say 'I Do'.",
        icon: Camera,
        image: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-7skoe4axa0.jpg?imwidth=463.3333333333333",
    },
    {
        title: "Cinematic Video",
        description: "High-end cinematic films that bring your wedding memories to life with professional storytelling.",
        icon: Video,
        image: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-6qxmjti1lm.jpg?imwidth=463.3333333333333",
    },
    {
        title: "Event Coverage",
        description: "Professional coverage for all your special events, ensuring no moment is missed.",
        icon: Users,
        image: "https://content.jdmagicbox.com/v2/comp/hyderabad/m1/040pxx40.xx40.251225124947.u8m1/catalogue/the-golden-drafts-kukatpally-hyderabad-photographers-5yqgon7i7h.jpg?imwidth=463.3333333333333",
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-[#050505]">
            <div className="container mx-auto px-6 text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-gold font-medium tracking-widest uppercase text-sm mb-4 block">
                        Our Expertise
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">
                        Premium <span className="text-gold">Services</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        From intimate ceremonies to grand celebrations, we provide world-class photography and cinematography services.
                    </p>
                </motion.div>
            </div>

            <div className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="luxury-card group"
                    >
                        <div className="relative h-48 overflow-hidden">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                            <div className="absolute top-4 left-4 w-10 h-10 bg-gold/90 rounded-full flex items-center justify-center text-black">
                                <service.icon size={20} />
                            </div>
                        </div>
                        <div className="p-8">
                            <h3 className="text-xl font-serif font-bold mb-3 group-hover:text-gold transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-white/50 text-sm leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
