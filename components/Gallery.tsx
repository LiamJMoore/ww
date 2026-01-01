
import React, { useState } from 'react';
import { MEME_DEPOT_URL } from '../constants';
import { ExternalLink, Database, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const RAW_MEME_URLS = [
    "https://i.ibb.co/HT7s7rXz/066e3df2-c8fe-4667-8894-a9f0cc3b5094-png.jpg",
    "https://i.ibb.co/NgX7ZBg7/1500x500-1.jpg",
    "https://i.ibb.co/B5gY1GVh/G7-PGQNWMAE13-Ic-png.png",
    "https://i.ibb.co/dwMK38z4/G7i-PW-Ea-YAAj5-TH-jfif.jpg",
    "https://i.ibb.co/bjLC5RLZ/G7ksjh3-Ww-AAqu-RF-jfif.jpg",
    "https://i.ibb.co/0jQbpYsX/G7lb-Vrg-Xw-AAvzc-O-jfif.jpg",
    "https://i.ibb.co/kghkT4By/G7vtj7l-W4-AIRbzw-1-jfif.jpg",
    "https://i.ibb.co/nNwmGgqR/G8d-OPO3-Xw-AAr-CKt-jfif.jpg",
    "https://i.ibb.co/W4ZnJKNw/G8o-8-PMXk-AAWa-ET-jfif.jpg",
    "https://i.ibb.co/0jMky86D/G8-Oxi-Jd-X0-Ag-Ivb-M-jfif.jpg",
    "https://i.ibb.co/ZzMh8WbH/G8-QDHD1-Xs-Aw-Ub9-A-jfif.jpg",
    "https://i.ibb.co/JwkQQ9tz/G8t-Lc-QX0-AAr-P8j-jfif.jpg",
    "https://i.ibb.co/FbrBBQF7/G8tfj-JAWUAA3-A3b-jfif.jpg",
    "https://i.ibb.co/DHhh7Vkt/G8t-O2-Xia0-AA0-PEM-jfif.jpg",
    "https://i.ibb.co/4ZmkjGT1/G8v7j-ABWIAE57mc-1-jfif.jpg",
    "https://i.ibb.co/Kj5kbwgW/G8v-Wba-Ka-MAAl-XLE-jfif.jpg",
    "https://i.ibb.co/q34JPH71/G8w-MOSKa-QAA-NJA-jfif.jpg",
    "https://i.ibb.co/hxqRP1xZ/G8x-S-4-a-IAA8-WPZ-jfif.jpg",
    "https://i.ibb.co/GfVm1CyD/G8y1-Xe-XIAA6-m-C-jfif.jpg",
    "https://i.ibb.co/prRVM5P6/G8zs-A5-Ob-AAA3d-Z-jfif.jpg",
    "https://i.ibb.co/svH3C55Q/G9-BZ-Vo-Wo-AA3-URp-jfif.jpg",
    "https://i.ibb.co/HfjGMzH3/G9-C3phuac-AAe-GY1-jfif.jpg",
    "https://i.ibb.co/S4B6w2tV/G9-Dfc-B0bo-AAZYa-H-jfif.jpg",
    "https://i.ibb.co/bgY1mPWR/G9-EE8-ea-UAA1-NPx-jfif.jpg",
    "https://i.ibb.co/RpXMVSqq/G9-Gdo8k-XEAAs-V7-jfif.jpg",
    "https://i.ibb.co/7JXP7TGZ/G9-GHASx-WAAAambq-jfif.jpg",
    "https://i.ibb.co/LhZCTS4t/G9-GN3lr-Wg-AAfou-N-jfif.jpg",
    "https://i.ibb.co/LXCP83cz/G9-H2u-P6-XQAAh20h-jfif.jpg",
    "https://i.ibb.co/1GwGZ9gg/G9-J-LNOb-MAAa-Nlb-jfif.jpg",
    "https://i.ibb.co/cct9NK0N/G9-J6-Hie-W8-AAB-Fk-jfif.jpg",
    "https://i.ibb.co/dYCBnHV/G9-Ku5r-MXUAAv-RRU-jfif.jpg",
    "https://i.ibb.co/CsvQdwN6/G9-Kwdq-b-QAA-jw-jfif.jpg",
    "https://i.ibb.co/Kp6bqmB7/G9-LIJy1-XYAAs-Mm-L-jfif.jpg",
    "https://i.ibb.co/YFMR68BY/G9-Ln-Rd-XXYAAHWES-jfif.jpg",
    "https://i.ibb.co/W4cCW668/G9-MDx-GXWQAAdc8-E-jfif.jpg",
    "https://i.ibb.co/YTbVHg8C/G9-Mt-St1-Wo-AQYF1-K-jfif.jpg",
    "https://i.ibb.co/TB5KHk5k/G9-Pk7-J6-W8-AAq86-J-jfif.jpg",
    "https://i.ibb.co/q33Mrtk8/G9-Po-Ydebo-AAVQ3-A-jfif.jpg",
    "https://i.ibb.co/ksjMDTRG/G9-Pxxm-Zbk-AAo-UJx-jfif.jpg",
    "https://i.ibb.co/Rk58spWd/G9-Qcvt-KXIAAhtr-M-jfif.jpg",
    "https://i.ibb.co/3yH72Hfr/G9-QHIJz-WQAA1d-QR-jfif.jpg",
    "https://i.ibb.co/Mkp1Hr5P/G9-QN-DEXo-AAO6p-U-jfif.jpg",
    "https://i.ibb.co/5XXqXMvF/G9-QNwnxa-IAAYWUR-jfif.jpg",
    "https://i.ibb.co/W447zm2C/G9-Qqr-Ktb0-AAs3u-K-jfif.jpg",
    "https://i.ibb.co/5gdJVKVW/G80-F-c-PW0-AAf6b-T-jfif.jpg",
    "https://i.ibb.co/4n2MYXWh/G82i6hn-WEAAZ9-M0-jfif.jpg",
    "https://i.ibb.co/3y2f0ZkD/G82-S8db-XYAAQYql-jfif.jpg",
    "https://i.ibb.co/21zLJb1T/G82-S8n5-Xg-AAhz-Io-jfif.jpg",
    "https://i.ibb.co/1GcvsRzf/G83z8-WHWQAAlwa5-jfif.jpg",
    "https://i.ibb.co/nNVgMLXp/G84be-Q-Wc-AAn6-PH-jfif.jpg",
    "https://i.ibb.co/60RgMR5v/G84-Qb5-OWw-AAf-LIg-jfif-1.jpg",
    "https://i.ibb.co/fzqMJfTC/G84-Qb5-OWw-AAf-LIg-jfif.jpg",
    "https://i.ibb.co/qMQRmpJz/G85-Cz-Kubg-AAIux-jfif.jpg",
    "https://i.ibb.co/sdc6chK6/G85-Jrzz-Ww-AA9-Pe-O-jfif.jpg",
    "https://i.ibb.co/s9xVcgyN/G85-S-Dag-AUPF-s-jfif.jpg",
    "https://i.ibb.co/hRxLJ9LJ/G85-U-sg-Xc-AAXu-LZ-jfif.jpg",
    "https://i.ibb.co/vxmgZRMR/G85-XMjlao-AA4-GHm-jfif.jpg",
    "https://i.ibb.co/hJVnd4hB/G85-ZRl-Bbo-AA4j1-K-jfif.jpg",
    "https://i.ibb.co/s9rBpMyh/G86-dzs-Xc-AA26-Kl-jfif.jpg",
    "https://i.ibb.co/202zwmSh/G87m-BTc-Xk-AEZq-LH-1-jfif.jpg",
    "https://i.ibb.co/mCKcxKHk/G87q-Jn-YWk-AADJq-T-jfif.jpg",
    "https://i.ibb.co/7tkNB8HP/G87-Qri9bk-AAq2-Fn-jfif.jpg",
    "https://i.ibb.co/wh7PR0BD/G87w-JUn-XUAA8s-MF-jfif.jpg",
    "https://i.ibb.co/4wr6z16G/G87-Wtkk-WUAAp-O6-jfif.jpg",
    "https://i.ibb.co/b535VFgJ/G88-IYWLWEAAYHe-I-jfif.jpg",
    "https://i.ibb.co/Qvw8b6hh/G88mt0-WAAM7m-VQ-jfif-1.jpg",
    "https://i.ibb.co/4gWRcnPk/G837-Bb-XUAAf-QMc-jfif.jpg",
    "https://i.ibb.co/pSmm6hX/G838-Eqx-WQAAIuf-V-jfif.jpg",
    "https://i.ibb.co/N6NVs2r5/G844iq-LXUAAqwbi-jfif.jpg",
    "https://i.ibb.co/SZdRJdr/G8822-PIXk-AE8ha-jfif.jpg",
    "https://i.ibb.co/Pz5RQgpz/G82899-HXYAA5vmd-jfif.jpg",
    "https://i.ibb.co/KjC28kYY/p3-W-NDXk-400x400-1.jpg",
    "https://i.ibb.co/zVrrDxF1/photo-2025-12-26-13-53-10-jpg.jpg",
    "https://i.ibb.co/DgGT5RLx/photo-2025-12-26-14-30-13-jpg.jpg",
    "https://i.ibb.co/b5RPqKJ1/photo-2025-12-26-16-15-32-jpg.jpg",
    "https://i.ibb.co/KjF2JVdJ/photo-2025-12-26-18-57-59-jpg.jpg",
    "https://i.ibb.co/7t4myqX3/photo-2025-12-26-21-47-58-jpg.jpg",
    "https://i.ibb.co/3mYnzffz/photo-2025-12-27-00-16-17-jpg.jpg",
    "https://i.ibb.co/ZRhn08Mh/photo-2025-12-27-18-35-38-jpg.jpg",
    "https://i.ibb.co/PGxGcvL8/photo-2025-12-27-21-09-42-jpg.jpg",
    "https://i.ibb.co/DDp1pfZg/photo-2025-12-27-21-39-20-jpg.jpg",
    "https://i.ibb.co/wFrpPQTp/photo-2025-12-27-21-58-37-jpg.jpg",
    "https://i.ibb.co/p6pwGJk3/photo-2025-12-27-22-18-46-jpg.jpg",
    "https://i.ibb.co/DPJZsSmt/photo-2025-12-27-22-19-52-jpg.jpg",
    "https://i.ibb.co/ycw9sSCM/photo-2025-12-27-22-28-27-jpg.jpg",
    "https://i.ibb.co/sdRxNNRF/u0-EN-arr-400x400.jpg",
    "https://i.ibb.co/XkjNmvvX/www.jpg"
];

const MEMES = RAW_MEME_URLS.map((src, index) => ({
    src,
    title: `CLASSIFIED ASSET #${(index + 1).toString().padStart(3, '0')}`
}));

export const Gallery: React.FC = () => {
    const [visibleCount, setVisibleCount] = useState(12);

    const showMore = () => {
        setVisibleCount(prev => prev + 12);
    };

    return (
        <section id="gallery" className="py-32 bg-abyss relative">
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>

             <div className="max-w-7xl mx-auto px-4 text-center mb-16 relative z-10">
                <motion.h2 
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="font-display text-4xl md:text-6xl text-white mb-4"
                >
                    MEME ARCHIVE
                </motion.h2>
                <div className="w-24 h-1 bg-neon-cyan mx-auto shadow-[0_0_10px_#00f3ff]"></div>
                <p className="font-mono text-cyan-400/60 mt-4 tracking-wide">
                    DECLASSIFIED COMMUNITY ASSETS // {MEMES.length} FILES FOUND
                </p>
            </div>
            
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                
                {/* Meme Depot Link */}
                <div className="flex justify-center mb-16">
                    <motion.a 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={MEME_DEPOT_URL} 
                        target="_blank" 
                        rel="noreferrer"
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-cyan-950/30 border border-neon-cyan/50 hover:bg-neon-cyan/10 transition-all rounded-sm overflow-hidden"
                    >
                        <div className="absolute inset-0 w-1 bg-neon-cyan group-hover:w-full transition-all duration-300 opacity-10"></div>
                        <Database className="text-neon-cyan" size={20} />
                        <span className="font-display font-bold text-lg text-white tracking-widest">ACCESS FULL DATABASE</span>
                        <ExternalLink size={16} className="text-cyan-400 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                </div>

                <motion.div 
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                        hidden: { opacity: 0 },
                        visible: {
                            opacity: 1,
                            transition: { staggerChildren: 0.1 }
                        }
                    }}
                >
                    {MEMES.slice(0, visibleCount).map((meme, idx) => (
                        <motion.div 
                            key={idx} 
                            variants={{
                                hidden: { opacity: 0, scale: 0.8 },
                                visible: { opacity: 1, scale: 1 }
                            }}
                            className="group relative aspect-square overflow-hidden border border-cyan-900 bg-slate-900 cursor-pointer"
                        >
                            <img 
                                src={meme.src} 
                                alt={meme.title} 
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2 opacity-70 group-hover:opacity-100" 
                            />
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 border-[1px] border-transparent group-hover:border-neon-cyan">
                                <span className="font-display font-bold text-lg text-white tracking-wider mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 text-center">
                                    {meme.title}
                                </span>
                                <span className="font-mono text-neon-cyan text-xs tracking-[0.2em] translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 shadow-[0_0_5px_#00f3ff]">
                                    RESTRICTED ASSET
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {visibleCount < MEMES.length && (
                    <div className="flex justify-center">
                        <button 
                            onClick={showMore}
                            className="flex items-center gap-2 text-neon-cyan font-mono hover:text-white transition-colors border-b border-neon-cyan/30 hover:border-neon-cyan pb-1"
                        >
                            LOAD MORE ASSETS <ChevronDown size={16} />
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};
