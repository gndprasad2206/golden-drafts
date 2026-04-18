"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-[#050505]">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto bg-bg-card border border-white/5 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-2xl">
                    <div className="flex-1 p-12 bg-gold">
                        <h3 className="text-3xl font-serif font-bold text-black mb-8">
                            Get in Touch
                        </h3>
                        <p className="text-black/80 mb-10 leading-relaxed font-medium">
                            Ready to capture your timeless moments? Reach out to us for bookings, inquiries, or just to say hello.
                        </p>

                        <div className="space-y-6">
                            <a
                                href="tel:07411945865"
                                className="flex items-center gap-4 text-black hover:bg-black/10 p-2 rounded-lg transition-colors"
                            >
                                <div className="w-10 h-10 border border-black/20 rounded-full flex items-center justify-center">
                                    <Phone size={20} />
                                </div>
                                <span className="font-bold text-lg">07411945865</span>
                            </a>
                            <a
                                href="https://wa.me/917411945865"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-4 text-black hover:bg-black/10 p-2 rounded-lg transition-colors"
                            >
                                <div className="w-10 h-10 border border-black/20 rounded-full flex items-center justify-center">
                                    <MessageCircle size={20} />
                                </div>
                                <span className="font-bold text-lg">WhatsApp Us</span>
                            </a>
                            <div className="flex items-center gap-4 text-black p-2">
                                <div className="w-10 h-10 border border-black/20 rounded-full flex items-center justify-center">
                                    <MapPin size={20} />
                                </div>
                                <span className="font-bold">Kukatpally, Hyderabad</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex-[1.2] p-12 bg-bg-card">
                        <h3 className="text-3xl font-serif font-bold text-white mb-8">
                            Send a <span className="text-gold">Message</span>
                        </h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                                        placeholder="Full Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                                        placeholder="Email Address"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">
                                    Message
                                </label>
                                <textarea
                                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-gold outline-none transition-colors h-32 resize-none"
                                    placeholder="Tell us about your event..."
                                ></textarea>
                            </div>
                            <button className="w-full py-4 bg-gold text-black font-bold rounded-lg hover:bg-gold-dark transition-colors shadow-lg shadow-gold/10">
                                SEND MESSAGE
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
