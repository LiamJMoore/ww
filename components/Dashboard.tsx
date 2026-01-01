
import React, { useEffect, useState } from 'react';
import { getSolanaBalance, getRecentSignatures, getTokenStats, getSolPrice, getTreasuryTokens } from '../services/heliusService';
import { TREASURY_WALLET, DEX_URL, CA } from '../constants';
import { Transaction, TokenStats, PortfolioItem, TreasuryPortfolio } from '../types';
import { Activity, Shield, Users, ExternalLink, Copy, Check, Wallet, Radar } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { motion } from 'framer-motion';

// Mock chart data for visuals
const PRICE_DATA = [
  { name: '10:00', val: 40 },
  { name: '11:00', val: 35 },
  { name: '12:00', val: 55 },
  { name: '13:00', val: 70 },
  { name: '14:00', val: 65 },
  { name: '15:00', val: 85 },
  { name: '16:00', val: 100 },
];

const COLORS = ['#00f3ff', '#0099ff', '#1e293b']; // Cyan, Blue, Slate

export const Dashboard: React.FC = () => {
    const [portfolio, setPortfolio] = useState<TreasuryPortfolio>({ solBalance: 0, solValueUsd: 0, tokens: [], totalValueUsd: 0 });
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [tokenStats, setTokenStats] = useState<TokenStats | null>(null);
    const [copied, setCopied] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [sPrice, tStats] = await Promise.all([getSolPrice(), getTokenStats()]);
                setTokenStats(tStats);

                const [balance, tokens] = await Promise.all([
                    getSolanaBalance(TREASURY_WALLET),
                    getTreasuryTokens(TREASURY_WALLET)
                ]);

                const solValue = balance * sPrice;
                const mappedTokens = tokens.map(t => {
                    if (t.mint === CA && tStats) {
                        return { ...t, symbol: '$WHITEWHALE', valueUsd: t.amount * tStats.price };
                    }
                    return { ...t, valueUsd: 0 };
                });

                const tokenValue = mappedTokens.reduce((acc, curr) => acc + (curr.valueUsd || 0), 0);
                const totalValue = solValue + tokenValue;

                setPortfolio({
                    solBalance: balance,
                    solValueUsd: solValue,
                    tokens: mappedTokens,
                    totalValueUsd: totalValue
                });
                
                const sigs = await getRecentSignatures(10);
                setTransactions(sigs);
            } catch (e) {
                console.error("Dashboard data fetch error", e);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 30000); 
        return () => clearInterval(interval);
    }, []);

    const copyTreasury = () => {
        navigator.clipboard.writeText(TREASURY_WALLET);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const formatCurrency = (val?: number) => val === undefined ? '---' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    const formatCompact = (val?: number) => val === undefined ? '---' : new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: "compact", maximumFractionDigits: 1 }).format(val);
    const formatPrice = (val?: number) => !val ? '---' : `$${val.toFixed(6)}`;

    // Prepare Pie Data
    const pieData = [
        { name: 'SOL', value: portfolio.solValueUsd },
        { name: '$WW', value: portfolio.tokens.find(t => t.mint === CA)?.valueUsd || 0 },
        { name: 'Other', value: 100 } 
    ];

    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section id="dashboard" className="py-24 bg-deep-navy relative border-t border-cyan-900/30">
             {/* Background Grid */}
             <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

             <div className="max-w-7xl mx-auto px-4 relative z-10">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-cyan-900/50 pb-4">
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="font-display text-4xl md:text-5xl font-bold text-white mb-2"
                        >
                            TRANSPARENCY <span className="text-neon-cyan">ENGINE</span>
                        </motion.h2>
                        <p className="font-mono text-cyan-400/60 tracking-wider">REAL-TIME ON-CHAIN INTEL // HELIUS RPC LINKED</p>
                    </div>
                    <div className="hidden md:flex items-center gap-2 text-neon-cyan font-mono text-sm">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-cyan"></span>
                        </span>
                        LIVE DATA STREAM
                    </div>
                </div>

                <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    transition={{ staggerChildren: 0.2 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                >
                    
                    {/* 1. TREASURY HUD */}
                    <motion.div variants={cardVariants} className="col-span-1 bg-black/40 backdrop-blur border border-cyan-800 p-1 relative group overflow-hidden hover:border-neon-cyan transition-colors duration-500">
                        {/* Scanline Overlay */}
                        <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(transparent_50%,rgba(0,243,255,0.1)_50%)] bg-[length:100%_4px]"></div>
                        <div className="absolute top-0 left-0 w-full h-1 bg-neon-cyan/50 animate-scan"></div>
                        
                        <div className="p-6 h-full flex flex-col relative z-10">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-display text-xl text-white flex items-center gap-2">
                                    <Shield className="text-neon-cyan" size={20} />
                                    VAULT STATUS
                                </h3>
                                <span className="text-[10px] font-mono text-cyan-400 border border-cyan-800 px-2 py-1 rounded">SECURE</span>
                            </div>

                            <div className="flex-1 flex flex-col justify-center items-center mb-6">
                                <div className="relative w-48 h-48 hover:scale-105 transition-transform duration-500">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                                stroke="none"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                        </PieChart>
                                    </ResponsiveContainer>
                                    {/* Center Text */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                                        <span className="text-cyan-400 text-xs font-mono">TOTAL VALUE</span>
                                        <span className="text-white font-display font-bold text-lg">{formatCompact(portfolio.totalValueUsd)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 font-mono text-sm border-t border-cyan-900 pt-4">
                                <div className="flex justify-between text-slate-300">
                                    <span>SOL HOLDINGS</span>
                                    <span className="text-white">{portfolio.solBalance.toFixed(2)} SOL</span>
                                </div>
                                <div className="flex justify-between text-slate-300">
                                    <span>$WW HOLDINGS</span>
                                    <span className="text-white text-neon-cyan">{(portfolio.tokens.find(t=>t.mint===CA)?.amount || 0 / 1000000).toLocaleString()} WW</span>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="mt-4 bg-cyan-950/30 p-2 rounded border border-cyan-900 flex items-center justify-between cursor-pointer hover:border-neon-cyan transition-colors group/addr" onClick={copyTreasury}>
                                <div className="flex items-center gap-2 overflow-hidden">
                                    <Wallet size={12} className="text-cyan-500" />
                                    <span className="font-mono text-xs text-cyan-500 truncate group-hover/addr:text-cyan-200 transition-colors">{TREASURY_WALLET}</span>
                                </div>
                                {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} className="text-cyan-500" />}
                            </div>
                        </div>
                    </motion.div>

                    {/* 2. METRICS HUD */}
                    <motion.div variants={cardVariants} className="col-span-1 bg-black/40 backdrop-blur border border-cyan-800 p-6 flex flex-col relative group hover:border-neon-cyan transition-colors duration-500">
                        <div className="absolute top-0 right-0 p-2 opacity-50">
                             <Activity size={100} className="text-cyan-900/50" strokeWidth={1} />
                        </div>
                        
                        <h3 className="font-display text-xl text-white mb-8 flex items-center gap-2 relative z-10">
                            <Radar className="text-hologram-pink" size={20} />
                            MARKET INTEL
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-8 relative z-10">
                            {[
                                { label: "MARKET CAP", val: formatCurrency(tokenStats?.marketCap), border: "border-hologram-pink" },
                                { label: "HOLDERS", val: tokenStats?.holders ? tokenStats.holders.toLocaleString() : '10,000+', border: "border-slate-600" },
                                { label: "LIQUIDITY", val: formatCurrency(tokenStats?.liquidity), border: "border-neon-cyan" },
                                { label: "PRICE", val: formatPrice(tokenStats?.price), border: "border-white" }
                            ].map((item, i) => (
                                <motion.div 
                                    key={i}
                                    whileHover={{ scale: 1.05 }}
                                    className={`bg-cyan-950/30 p-3 border-l-2 ${item.border}`}
                                >
                                    <p className="text-[10px] font-mono text-cyan-400 mb-1">{item.label}</p>
                                    <p className="text-white font-display text-lg">{item.val}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="flex-1 min-h-[150px] relative z-10">
                             <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={PRICE_DATA}>
                                    <Bar dataKey="val" fill="#00f3ff" radius={[2, 2, 0, 0]} animationDuration={1500} />
                                    <Tooltip 
                                        contentStyle={{ backgroundColor: '#020617', borderColor: '#0099ff', borderRadius: '4px' }}
                                        itemStyle={{ color: '#00f3ff', fontFamily: 'Share Tech Mono' }}
                                        cursor={{fill: 'rgba(0, 243, 255, 0.05)'}}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        
                        <a href={DEX_URL} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 text-xs font-mono text-cyan-500 hover:text-white transition-colors">
                            FULL CHART ANALYSIS <ExternalLink size={12} />
                        </a>
                    </motion.div>

                    {/* 3. TRENCH FEED HUD */}
                    <motion.div variants={cardVariants} className="col-span-1 bg-black/40 backdrop-blur border border-cyan-800 p-6 flex flex-col h-[500px] lg:h-auto relative hover:border-neon-cyan transition-colors duration-500">
                        <h3 className="font-display text-xl text-white mb-6 flex items-center gap-2">
                            <Users className="text-green-400" size={20} />
                            LIVE FEED
                        </h3>
                        
                        <div className="flex-1 overflow-y-auto pr-2 space-y-2 scrollbar-thin font-mono text-xs">
                            {transactions.map((tx, i) => (
                                <motion.div 
                                    key={tx.signature} 
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="p-3 bg-cyan-950/20 border border-cyan-900 hover:border-neon-cyan/50 transition-colors flex flex-col gap-1 group"
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-400">TX ID: {tx.signature.slice(0, 8)}...</span>
                                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${tx.status === 'success' ? 'bg-green-900/20 text-green-400' : 'bg-red-900/20 text-red-400'}`}>
                                            {tx.status.toUpperCase()}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] text-cyan-600">{new Date(tx.blockTime * 1000).toLocaleTimeString()}</span>
                                        <a href={`https://solscan.io/tx/${tx.signature}`} target="_blank" rel="noreferrer" className="opacity-0 group-hover:opacity-100 transition-opacity text-neon-cyan">
                                            <ExternalLink size={10} />
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </motion.div>
             </div>
        </section>
    );
};
