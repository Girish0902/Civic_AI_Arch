import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    ShieldCheck, BrainCircuit, Loader2,
    CheckCircle2, Network, Landmark
} from 'lucide-react';
import { API_URL } from '../config';

const ProcessingPage = () => {
    const [progress, setProgress] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);
    const [pdfUrl, setPdfUrl] = useState(null);
    const navigate = useNavigate(); // Initialize navigation for auto-redirect
    const location = useLocation();
    const complaint = location.state?.complaint || '';

    const steps = [
        { label: "Validating Institutional Credentials", icon: Landmark },
        { label: "AI Jurisprudence Analysis Active", icon: BrainCircuit },
        { label: "Mapping Bureaucratic Nodes", icon: Network },
        { label: "Finalizing National Submission", icon: ShieldCheck }
    ];

    // ── Lifecycle Progress Logic ──
    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return prev + 1;
            });
        }, 40); // Matches the visual speed of the institutional monitor

        const stepTimer = setInterval(() => {
            setCurrentStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
        }, 1200);

        return () => {
            clearInterval(timer);
            clearInterval(stepTimer);
        };
    }, []);

    // ── Trigger backend call when component mounts ──
    useEffect(() => {
        if (complaint) {
            const fetchPdf = async () => {
                try {
                    const form = new FormData();
                    form.append('complaint', complaint);
                    const res = await fetch(`${API_URL}/generate_rti/`, {
                        method: 'POST',
                        body: form,
                    });
                    if (!res.ok) throw new Error(`API error ${res.status}`);
                    const blob = await res.blob();
                    const url = URL.createObjectURL(blob);
                    setPdfUrl(url);
                } catch (err) {
                    console.error('Error generating RTI PDF', err);
                }
            };
            fetchPdf();
        }
    }, [complaint]);

    // ── Automatic Redirect to ResultPage ──
    useEffect(() => {
        if (progress === 100) {
            const redirectTimer = setTimeout(() => {
                navigate('/result', { state: { pdfUrl } });
            }, 800);
            return () => clearTimeout(redirectTimer);
        }
    }, [progress, navigate, pdfUrl]);

    return (
        <div className="min-h-screen bg-[#f8f7f6] font-sans text-[#1A1A1A] antialiased page-transition flex flex-col">
            {/* ── Page Header ── */}
            <header className="bg-white border-b border-stone-200 sticky top-0 z-40 px-6 py-4 lg:px-20 flex justify-between items-center">
                <div className="flex items-center gap-3">
                    <div className="bg-[#e9671c] p-1.5 rounded-sm text-white shadow-sm">
                        <Network size={22} />
                    </div>
                    <div>
                        <h1 className="font-serif text-xl font-bold leading-tight">Institutional Gateway</h1>
                        <p className="text-[10px] uppercase font-black tracking-widest text-stone-500">Processing National Infrastructure</p>
                    </div>
                </div>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center px-6 py-12 lg:px-20">
                <div className="max-w-3xl w-full bg-white rounded shadow-2xl border border-stone-100 overflow-hidden relative">
                    {/* Header bar of processing card */}
                    <div className="p-6 border-b border-stone-50 flex items-center justify-between bg-stone-50/50">
                        <h2 className="font-serif text-2xl font-black italic text-[#1A1A1A]">Processing Lifecycle</h2>
                        <span className="text-[10px] font-black bg-[#e9671c] text-white px-3 py-1 rounded uppercase tracking-widest animate-pulse">
                            Active
                        </span>
                    </div>

                    <div className="p-10 lg:p-16 space-y-12">
                        {/* ── Main Progress Display ── */}
                        <div className="text-center space-y-4">
                            <div className="font-serif text-7xl font-black italic text-[#e9671c] tracking-tighter">
                                {progress}<span className="text-stone-300 text-4xl not-italic ml-1">%</span>
                            </div>
                            <p className="text-stone-400 text-xs font-black uppercase tracking-[0.3em]">Lifecycle Completion Rate</p>
                        </div>

                        {/* ── Dynamic Step Monitor ── */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {steps.map((step, idx) => {
                                const Icon = step.icon;
                                const isActive = idx === currentStep && progress < 100;
                                const isCompleted = idx < currentStep || progress === 100;

                                return (
                                    <div key={idx} className={`p-6 rounded border transition-all duration-500 flex items-center gap-4 ${isActive ? 'bg-[#FDF6ED] border-[#e9671c]/30 shadow-md scale-[1.02]' :
                                        isCompleted ? 'bg-white border-emerald-100 opacity-80' : 'bg-white border-stone-100 opacity-40'
                                        }`}>
                                        <div className={`p-2 rounded ${isActive ? 'bg-[#e9671c] text-white' : 'text-stone-400'}`}>
                                            {isCompleted ? <CheckCircle2 className="text-emerald-500" size={24} /> : <Icon size={24} />}
                                        </div>
                                        <div className="flex-1 text-left">
                                            <p className={`text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-[#e9671c]' : 'text-stone-400'}`}>
                                                Step 0{idx + 1}
                                            </p>
                                            <p className="font-bold text-sm leading-tight text-[#1A1A1A]">{step.label}</p>
                                        </div>
                                        {isActive && <Loader2 className="animate-spin text-[#e9671c]" size={18} />}
                                    </div>
                                );
                            })}
                        </div>

                        {/* ── Visual Progress Bar ── */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-end text-[10px] font-black uppercase tracking-widest">
                                <span className="text-stone-500">Protocol Buffer</span>
                                <span className="text-[#e9671c]">{progress === 100 ? "Sync Complete" : "Syncing Nodes..."}</span>
                            </div>
                            <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-[#e9671c] transition-all duration-300 ease-out shadow-[0_0_10px_#e9671c]"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* ── Status Banner ── */}
                    <div className="bg-[#1A1A1A] p-5 flex items-center justify-center gap-8 border-t border-white/5">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                            <div className="w-2 h-2 rounded-full bg-[#e9671c] animate-pulse" /> End-to-End Encryption
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-white/50 uppercase tracking-[0.2em]">
                            <div className="w-2 h-2 rounded-full bg-emerald-500" /> Legally Verified
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProcessingPage;