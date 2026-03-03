import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Shield, Eye, ArrowRight, Mail, Landmark } from 'lucide-react';

const CivicArchSignup = () => {
    const [role, setRole] = useState('citizen');
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        navigate('/file-rti');
    };

    return (
        <div className="min-h-screen bg-[#FDF6ED] font-sans text-slate-800 flex flex-col p-2 md:p-4 overflow-hidden">
            {/* Navbar */}
            <nav className="flex justify-between items-center max-w-5xl mx-auto w-full mb-4">
                <div className="flex items-center gap-2">
                    <div className="bg-[#e9671c] p-1 rounded-sm text-white shadow-sm">
                        <Landmark size={18} />
                    </div>
                    <span className="font-bold text-lg tracking-tight">CivicArch AI</span>
                </div>
                <div className="flex items-center gap-3 text-xs">
                    <span className="text-slate-500 hidden sm:inline">Already have an account?</span>
                    <Link to="/login" className="border border-[#e9671c] text-[#e9671c] px-4 py-1.5 rounded-md font-medium hover:bg-[#e9671c] hover:text-white transition-colors">
                        Login
                    </Link>
                </div>
            </nav>

            {/* Main Card */}
            <main className="max-w-4xl mx-auto w-full bg-white rounded-xl shadow-xl overflow-hidden flex flex-col md:flex-row max-h-[85vh]">
                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    <h1 className="font-serif text-2xl font-bold leading-tight mb-1 text-[#1A1A1A]">Join the Architecture</h1>
                    <p className="text-slate-500 mb-4 text-xs max-w-xs font-medium leading-relaxed">
                        Empowering citizens through AI-driven civic participation.
                    </p>

                    <div className="flex bg-[#FDF1EA] p-0.5 rounded-lg mb-4 max-w-[240px]">
                        <button onClick={() => setRole('citizen')}
                            className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-md text-xs font-bold transition-all ${role === 'citizen' ? 'bg-white text-[#e9671c] shadow-sm' : 'text-slate-500'}`}>
                            <User size={14} /> Citizen
                        </button>
                        <button onClick={() => setRole('admin')}
                            className={`flex-1 flex items-center justify-center gap-2 py-1.5 rounded-md text-xs font-bold transition-all ${role === 'admin' ? 'bg-white text-[#e9671c] shadow-sm' : 'text-slate-500'}`}>
                            <Shield size={14} /> Admin
                        </button>
                    </div>

                    <form className="space-y-3" onSubmit={handleSignup}>
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <label className="block text-[9px] font-bold text-slate-700 uppercase mb-0.5 tracking-wider">Full Name</label>
                                <input type="text" placeholder="Rahul Sharma" className="w-full p-2 bg-[#F8F7F6] border border-transparent rounded focus:border-[#e9671c] outline-none text-sm transition-all" />
                            </div>
                            <div className="w-24">
                                <label className="block text-[9px] font-bold text-slate-700 uppercase mb-0.5 tracking-wider">Pincode</label>
                                <input type="text" placeholder="110001" className="w-full p-2 bg-[#F8F7F6] border border-transparent rounded focus:border-[#e9671c] outline-none text-sm transition-all" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-[9px] font-bold text-slate-700 uppercase mb-0.5 tracking-wider">Official Email</label>
                            <input type="email" required placeholder="name@domain.gov.in" className="w-full p-2 bg-[#F8F7F6] border border-transparent rounded focus:border-[#e9671c] outline-none text-sm transition-all" />
                        </div>
                        <div>
                            <label className="block text-[9px] font-bold text-slate-700 uppercase mb-0.5 tracking-wider">Password</label>
                            <div className="relative">
                                <input type="password" required placeholder="••••••••" className="w-full p-2 bg-[#F8F7F6] border border-transparent rounded focus:border-[#e9671c] outline-none text-sm transition-all" />
                                <Eye size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#e9671c] opacity-70 cursor-pointer" />
                            </div>
                        </div>
                        <button type="submit" className="w-full bg-[#e9671c] text-white py-2.5 rounded font-bold flex items-center justify-center gap-2 hover:bg-[#C0392B] transition-colors mt-2 text-sm shadow-md">
                            Create Account <ArrowRight size={18} />
                        </button>
                    </form>

                    <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                        <div className="relative flex justify-center text-[9px] uppercase font-bold text-slate-400">
                            <span className="bg-white px-2">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <button className="flex items-center justify-center gap-2 border border-slate-100 py-2 rounded text-xs font-bold hover:bg-slate-50 transition-colors uppercase tracking-tighter">
                            <img src="https://www.google.com/favicon.ico" className="w-3 h-3" alt="Google" /> Google
                        </button>
                        <button className="flex items-center justify-center gap-2 border border-slate-100 py-2 rounded text-xs font-bold hover:bg-slate-50 transition-colors uppercase tracking-tighter">
                            <Mail size={14} className="text-[#e9671c]" /> Gmail
                        </button>
                    </div>
                </div>

                {/* Right Branding Panel */}
                <div className="hidden md:flex flex-1 flex-col bg-[#e9671c]">
                    <div className="h-[45%] relative overflow-hidden m-4 rounded-lg shadow-inner">
                        <img src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1000" alt="Institutional" className="w-full h-full object-cover" />
                    </div>
                    <div className="h-[55%] p-8 text-white flex flex-col justify-center">
                        <span className="bg-[#C0392B] text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full w-fit mb-3">Institutional Platform</span>
                        <h2 className="font-serif text-2xl font-bold mb-2 tracking-tight">Empowering Digital India</h2>
                        <p className="text-white/80 text-xs leading-relaxed mb-6 font-light">Unified portal for intelligent governance and administrative transparency.</p>
                        <div className="flex gap-6 border-t border-white/20 pt-4">
                            <div><div className="text-lg font-bold">1.2B+</div><div className="text-[9px] uppercase opacity-60 font-bold">Citizens</div></div>
                            <div><div className="text-lg font-bold">750+</div><div className="text-[9px] uppercase opacity-60 font-bold">Districts</div></div>
                            <div><div className="text-lg font-bold">AI</div><div className="text-[9px] uppercase opacity-60 font-bold">Powered</div></div>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="max-w-4xl mx-auto w-full mt-4 py-2 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                <div className="flex gap-4"><a href="#" className="hover:text-slate-600">Privacy</a><a href="#" className="hover:text-slate-600">Terms</a></div>
                <div>© 2024 CivicArch AI</div>
            </footer>
        </div>
    );
};

export default CivicArchSignup;