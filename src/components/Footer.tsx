"use client";

import Link from "next/link";
import { Camera, Globe, Video, Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-12 bg-black border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-serif font-bold text-white uppercase">
                            The Golden <span className="text-gold">Drafts</span>
                        </span>
                    </Link>

                    <div className="flex items-center gap-6">
                        <a href="#" className="text-white/50 hover:text-gold transition-colors">
                            <Camera size={20} />
                        </a>
                        <a href="#" className="text-white/50 hover:text-gold transition-colors">
                            <Globe size={20} />
                        </a>
                        <a href="#" className="text-white/50 hover:text-gold transition-colors">
                            <Video size={20} />
                        </a>
                    </div>

                    <p className="text-white/40 text-xs uppercase tracking-widest font-medium">
                        © 2025 The Golden Drafts. All Rights Reserved.
                    </p>
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 text-center">
                    <p className="text-white/30 text-[10px] uppercase tracking-tighter flex items-center justify-center gap-1">
                        Made with <Heart size={8} className="text-gold" /> for Premium Memories.
                    </p>
                </div>
            </div>
        </footer>
    );
}
