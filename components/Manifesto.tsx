
import React from 'react';
import { ChevronRight } from 'lucide-react';
import { IMAGES, VISIONARY_URL } from '../constants';
import { motion } from 'framer-motion';

export const Manifesto: React.FC = () => {
    return (
        <section id="manifesto" className="py-32 relative bg-abyss overflow-hidden">
            {/* Mission Log Aesthetics */}
            <div className="absolute top-0 left-8 h-full w-px bg-cyan-900/30 hidden md:block"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Visual Side */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative group"
                    >
                        <div className="absolute -inset-2 bg-gradient-to-r from-neon-cyan to-hologram-pink opacity-20 blur-lg rounded-sm group-hover:opacity-40 transition-opacity duration-700"></div>
                        <img 
                            src={IMAGES.WHALE_ART} 
                            alt="The White Whale" 
                            className="relative z-10 w-full rounded-sm shadow-2xl border border-cyan-900 grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                        />
                        {/* Quote Box */}
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="absolute -bottom-8 -right-8 z-20 bg-black/80 backdrop-blur p-6 border border-cyan-700 max-w-sm shadow-2xl hidden md:block"
                        >
                            <p className="font-mono text-neon-cyan text-sm italic mb-3 leading-relaxed">
                                "The ocean does not care about your price targets. The ocean simply is. Be the ocean."
                            </p>
                            <a href={VISIONARY_URL} target="_blank" rel="noreferrer" className="text-slate-400 text-xs font-bold hover:text-white transition-colors flex items-center gap-1">
                                — COMMANDER @TheWhiteWhaleV2 <ChevronRight size={12} />
                            </a>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <div className="pl-0 md:pl-12">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="font-display text-4xl md:text-5xl font-bold text-white mb-12"
                        >
                            MISSION LOG: <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 to-cyan-600">ETHICAL STEWARDSHIP</span>
                        </motion.h2>

                        <div className="space-y-12">
                            {[
                                { id: "01", title: "THE TAKEOVER", text: "The developer fled. The chart bled. But the community refused to die. We executed a Community Takeover (CTO) to seize control.", color: "text-neon-cyan", border: "hover:border-neon-cyan", dot: "group-hover:bg-neon-cyan", shadow: "#00f3ff" },
                                { id: "02", title: "ANTI-KOL DOCTRINE", text: "We reject the 'pay-to-pump' model. No paid influencers. No shadowy cabals. Our marketing is organic meme warfare.", color: "text-hologram-pink", border: "hover:border-hologram-pink", dot: "group-hover:bg-hologram-pink", shadow: "#d946ef" },
                                { id: "03", title: "RADICAL TRANSPARENCY", text: "The dashboard isn't just for show. It connects directly to the blockchain via Helius. You see what we see.", color: "text-green-400", border: "hover:border-green-400", dot: "group-hover:bg-green-400", shadow: "#4ade80" }
                            ].map((chapter, index) => (
                                <motion.div 
                                    key={chapter.id}
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.2, duration: 0.5 }}
                                    viewport={{ once: true }}
                                    className={`relative pl-8 border-l border-cyan-900 ${chapter.border} transition-colors duration-300 group cursor-default`}
                                >
                                    <div className={`absolute -left-[5px] top-0 w-2.5 h-2.5 bg-cyan-900 ${chapter.dot} rounded-full transition-colors shadow-[0_0_10px_${chapter.shadow}] opacity-50 group-hover:opacity-100`}></div>
                                    <h3 className="font-display text-2xl text-white mb-2 flex items-center gap-2">
                                        <span className={`${chapter.color} text-sm font-mono tracking-widest`}>{chapter.id}</span>
                                        {chapter.title}
                                    </h3>
                                    <p className="font-body text-slate-400 text-lg leading-relaxed group-hover:text-slate-200 transition-colors">
                                        {chapter.text}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
