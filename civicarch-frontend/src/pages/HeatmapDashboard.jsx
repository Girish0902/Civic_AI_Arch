import React from 'react';
import {
    Network, Clock3, ShieldCheck, BrainCircuit,
    MapPin, ChevronDown, Filter, Map,
    HardHat, Droplets
} from 'lucide-react';

const HeatmapDashboard = () => {
    // Metrics using Playfair for numerical emphasis
    const metrics = [
        { icon: Network, label: 'TOTAL FILINGS', value: '1,42,892', change: '+12.4%', sub: 'NATIONAL VOLUME' },
        { icon: Clock3, label: 'AVG RESPONSE', value: '18.4 Days', change: '-2.1 Days', sub: 'ADMINISTRATIVE LATENCY' },
        { icon: ShieldCheck, label: 'COMPLIANCE RATE', value: '84.2%', change: '+0.8%', sub: 'LEGALLY ADHERED' },
        { icon: BrainCircuit, label: 'AI AUDIT SCORE', value: '9.2/10', change: '+0.3', sub: 'DATA INTEGRITY RATING' },
    ];

    const deptScores = [
        { name: 'DoPT', score: 8.8, change: '+0.2' },
        { name: 'Jal Shakti', score: 8.5, change: '+0.1' },
        { name: 'MoHUA', score: 6.2, change: '-0.4' },
        { name: 'MoEFCC', score: 4.1, change: '-0.7' },
    ];

    const mapImg = 'https://lh3.googleusercontent.com/aida-public/AB6AXuAdrJn7M0Bw-p7AMqQCuogkMTgu1c99wrVhfA-KytyiCITXjQ1Gc8ZkB9HVmNz8byuYJJfgjUo-pWeCqtKIx5vp0dGHB_G-FAPG_tX5OjiAU82EhQzaObw5L9Dx_pe89raw6atuM1zQZtMMfQQBb6CYpNYMqymOOWBVIU8aT-qFtn3EKil2SPzc4e0qCRwBuWuBG8-u6JxwiUaWP1uEaRZIvXWL9le0k3fDLWlf5q8SBYnRDbTd2J7DFcB9h3wRX4ePzrGCkczBgg';

    return (
        <div className="min-h-screen bg-[#f8f7f6] font-sans text-[#1A1A1A] antialiased page-transition">
            {/* ── Institutional Header ── */}
            <header className="bg-white border-b border-stone-200 sticky top-0 z-40 px-6 py-4 lg:px-20">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-[#e9671c] p-1.5 rounded-sm text-white shadow-sm">
                            <Network size={22} />
                        </div>
                        <div>
                            {/* Playfair Display Serif for Branding */}
                            <h1 className="font-serif text-2xl font-black italic tracking-tight">Institutional Heatmap</h1>
                            <p className="text-[9px] uppercase font-bold tracking-[0.2em] text-stone-400">NATIONAL TRANSPARENCY MONITOR</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-stone-50 border border-stone-100 rounded text-[10px] font-bold text-stone-500 uppercase tracking-widest">
                            <Clock3 size={14} className="text-[#e9671c]" /> REAL-TIME SYNC: 0S AGO
                        </div>
                        <button className="bg-[#1A1A1A] text-white px-6 py-2 rounded-sm font-bold text-xs tracking-widest hover:bg-black transition-all shadow-md uppercase">
                            Export Report
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-10 lg:px-20 space-y-12">
                {/* ── Title and Filters Section ── */}
                <div className="flex flex-col lg:flex-row justify-between items-end gap-6 border-b border-stone-100 pb-8">
                    <div className="max-w-2xl">
                        <h2 className="text-5xl font-black uppercase tracking-tighter leading-none mb-3">Civic Pulse <span className="text-[#e9671c]">Heatmap</span></h2>
                        <p className="text-stone-500 text-sm font-medium leading-relaxed">Real-time visualization of civic engagement, infrastructure health, and public grievances across the nation.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {['Department', 'State', 'Last 30 Days'].map((f) => (
                            <button key={f} className="flex items-center gap-4 bg-white border border-stone-200 px-4 py-2 rounded text-[10px] font-black uppercase tracking-widest text-stone-600 hover:border-[#e9671c] transition-all">
                                {f} <ChevronDown size={14} className="text-[#e9671c]" />
                            </button>
                        ))}
                        <button className="bg-[#e9671c] text-white px-6 py-2 rounded font-bold text-xs flex items-center gap-2 shadow-lg shadow-orange-200 uppercase tracking-wider">
                            <Filter size={14} /> Apply Filters
                        </button>
                    </div>
                </div>

                {/* ── Key Metrics Grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((m, i) => (
                        <div key={i} className="bg-white p-7 rounded border-b-2 border-transparent hover:border-[#e9671c] shadow-sm transition-all duration-300">
                            <div className="flex items-center gap-3 mb-5">
                                <m.icon className="text-[#e9671c]" size={20} />
                                <span className="text-[10px] font-black uppercase tracking-[0.15em] text-stone-400">{m.label}</span>
                            </div>
                            {/* Bold, Italic Serif Font for Numbers */}
                            <div className="font-serif text-4xl font-black italic text-[#1A1A1A] mb-2">{m.value}</div>
                            <div className="text-[10px] font-bold text-stone-400 flex justify-between uppercase tracking-wider">
                                <span>{m.sub}</span>
                                <span className={m.change.startsWith('+') ? 'text-emerald-600' : 'text-red-600'}>{m.change}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Map Visualizer and Audit Panel ── */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 bg-[#1A1A1A] rounded overflow-hidden relative group shadow-2xl">
                        <div className="p-6 flex items-center justify-between border-b border-white/5 bg-[#1A1A1A]/90 backdrop-blur-md relative z-10">
                            <h2 className="font-serif text-2xl text-white font-black italic tracking-tight">Civic Pulse Heatmap</h2>
                            <div className="flex gap-4">
                                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-white/50">
                                    <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_red]" /> CRITICAL
                                </div>
                                <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-white/50">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_emerald]" /> COMPLIANT
                                </div>
                            </div>
                        </div>

                        <div className="aspect-video relative overflow-hidden bg-[#0D0D0D]">
                            <div className="absolute inset-0 grayscale opacity-30 group-hover:grayscale-0 transition-all duration-1000"
                                style={{ backgroundImage: `url('${mapImg}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

                            <div className="absolute top-[35%] left-[45%] flex items-center justify-center">
                                <div className="w-12 h-12 rounded-full bg-[#e9671c]/20 animate-ping absolute" />
                                <div className="w-4 h-4 rounded-full bg-[#e9671c] border-2 border-white shadow-xl relative z-10" />
                            </div>

                            <div className="absolute bottom-6 right-6 bg-[#1A1A1A]/95 border border-white/10 p-5 rounded shadow-2xl">
                                <div className="grid grid-cols-2 gap-x-8 gap-y-3 font-serif">
                                    <span className="text-stone-500 text-[9px] font-black uppercase tracking-widest font-sans">TOTAL FILINGS</span>
                                    <span className="text-[#e9671c] font-black italic text-sm text-right">1,42,892</span>
                                    <span className="text-stone-500 text-[9px] font-black uppercase tracking-widest font-sans">AVG RESPONSE</span>
                                    <span className="text-[#e9671c] font-black italic text-sm text-right">18.4 DAYS</span>
                                    <span className="text-stone-500 text-[9px] font-black uppercase tracking-widest font-sans">SUCCESS RATE</span>
                                    <span className="text-[#e9671c] font-black italic text-sm text-right">84.2%</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded shadow-sm border border-stone-100">
                        <h3 className="text-[#e9671c] text-[10px] font-black uppercase tracking-[0.3em] mb-4">INTEGRITY MONITOR</h3>
                        <h2 className="font-serif text-3xl font-black italic mb-10 text-[#1A1A1A]">Dept. Audit Scores</h2>
                        <div className="space-y-8">
                            {deptScores.map((dept, i) => (
                                <div key={i}>
                                    <div className="flex justify-between items-end mb-3">
                                        <span className="font-black text-xs uppercase tracking-widest text-stone-600">{dept.name}</span>
                                        <span className="font-serif font-black text-xl text-[#e9671c]">{dept.score}<span className="text-stone-300 text-[10px] not-italic ml-1">/10</span></span>
                                    </div>
                                    <div className="w-full h-1 bg-stone-100 rounded-full overflow-hidden">
                                        <div className={`h-full transition-all duration-1000 ${dept.score > 7 ? 'bg-emerald-500' : 'bg-[#e9671c]'}`} style={{ width: `${dept.score * 10}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Status Insight Cards ── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
                    {[
                        { label: 'MOST ACTIVE STATE', title: 'Maharashtra', val: '12.5%', icon: Map, color: 'border-[#e9671c]' },
                        { label: 'TOP DEPARTMENT', title: 'Public Works', val: '5.2%', icon: HardHat, color: 'border-[#1A1A1A]' },
                        { label: 'TRENDING ISSUE', title: 'Water Supply', val: 'CRITICAL', icon: Droplets, color: 'border-orange-400' }
                    ].map((card, i) => (
                        <div key={i} className={`bg-white border-l-4 ${card.color} p-8 shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-shadow`}>
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-stone-400 text-[9px] font-black uppercase tracking-[0.2em]">{card.label}</span>
                                    <card.icon size={22} className="text-[#e9671c]" />
                                </div>
                                <h4 className="text-4xl font-black tracking-tighter text-[#1A1A1A] uppercase">{card.title}</h4>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className={`text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-widest ${card.val === 'CRITICAL' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                                    {card.val}
                                </span>
                                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest font-serif italic">
                                    {card.val === 'CRITICAL' ? '42 new reports' : 'vs last month'}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="bg-[#1A1A1A] text-stone-500 pt-20 pb-10 border-t-4 border-[#e9671c]">
                <div className="max-w-7xl mx-auto px-6 lg:px-20 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-black uppercase tracking-[0.3em]">
                    <div className="text-white/40">© 2024 CIVICARCH AI. INSTITUTIONAL DIGITAL INITIATIVE.</div>
                    <div className="flex gap-10">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">API Support</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default HeatmapDashboard;