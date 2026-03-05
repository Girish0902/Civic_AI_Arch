import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
    LayoutDashboard, FileText, Gavel, Mail,
    History, Verified, ListChecks, Send,
    FileType, HelpCircle, CheckCircle
} from 'lucide-react';

const ResultsPage = () => {
    const location = useLocation();
    const pdfUrl = location.state?.pdfUrl || null;

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = () => {
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-[#f8f7f6] font-sans text-slate-900 antialiased page-transition">

            {/* ── Top Navigation ── */}
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-orange-100 bg-white px-6 py-3 lg:px-20">
                <div className="flex items-center gap-4 text-[#e9671c]">
                    <div className="flex size-8 items-center justify-center rounded bg-[#e9671c] text-white shadow-sm">
                        <LayoutDashboard size={20} />
                    </div>
                    <h2 className="text-lg font-bold tracking-tight text-slate-900">CivicArch AI</h2>
                </div>
                <div className="hidden items-center gap-8 md:flex text-sm font-medium">
                    <a className="text-slate-600 hover:text-[#e9671c]" href="#">Dashboard</a>
                    <a className="border-b-2 border-[#e9671c] pb-1 text-[#e9671c] font-bold" href="#">Documents</a>
                    <a className="text-slate-600 hover:text-[#e9671c]" href="#">Archives</a>
                    <a className="text-slate-600 hover:text-[#e9671c]" href="#">Help</a>
                </div>
                <div className="flex items-center gap-4">
                    <div
                        className="size-10 rounded-full border border-orange-200 bg-cover bg-center"
                        style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbGQ_6HvML8V7cyTGjxqoKbr64RnlCk5WqHBtGcBysa_nsXDVubgsRCnAyj5FmVTyF1h0mUgqMsJiTGlXHtn0ZCZ61YRdj2OmBF-3u72LO4CPoSIdqdsp77DZhN-C26Hc1NkiS5hoDNeO_HpU_fLFmQUx13Q2W0RfhLIFO1jo2r7G3Dd6g8kzQYiLkx2fa8GmFSaz3bjwdHxjiUEdd2Ne_NmPqXbl3qulgUBvUagA2QOYwluQilcbGnPpQhg00WNek5oozjDHTfg')` }}
                    ></div>
                </div>
            </header>

            {/* ── Tabs ── */}
            <div className="border-b border-orange-100 bg-white">
                <div className="mx-auto flex max-w-7xl gap-8 px-6 lg:px-20 text-sm">
                    <button className="flex items-center gap-2 border-b-[3px] border-[#e9671c] pb-3 pt-4 font-bold text-slate-900">
                        <FileText size={18} /> RTI Application
                    </button>
                    <button className="flex items-center gap-2 border-b-[3px] border-transparent pb-3 pt-4 font-medium text-slate-500 hover:text-[#e9671c]">
                        <Gavel size={18} /> Grievance Redressal
                    </button>
                </div>
            </div>

            <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 lg:flex-row lg:px-10">

                {/* ── Left Column: Institutional Document Preview ── */}
                <div className="flex flex-1 flex-col gap-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold font-serif italic">RTI{pdfUrl ? '' : '/2024/089'}</h1>
                            <p className="text-sm text-slate-500">Drafting complete. Last edited 2 minutes ago.</p>
                        </div>
                        <button className="flex items-center gap-2 rounded border border-slate-200 bg-white px-4 py-2 text-sm font-semibold hover:bg-slate-50 shadow-sm transition-all">
                            <History size={18} /> Version History
                        </button>
                    </div>

                    <div className="min-h-[1000px] w-full rounded border border-slate-100 bg-white p-12 shadow-2xl lg:p-20">
                        <div className="mx-auto max-w-[800px] space-y-8">
                            {pdfUrl ? (
                                <div className="text-center">
                                    <a
                                        href={pdfUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-600 underline"
                                    >
                                        Download generated RTI PDF
                                    </a>
                                </div>
                            ) : (
                                <>
                                    <div className="border-b-2 border-orange-100 pb-8 text-center">
                                        <h2 className="text-xl font-bold font-serif uppercase tracking-widest text-[#e9671c]">Form A</h2>
                                        <p className="font-bold text-slate-700">Application for seeking information under the Right to Information Act, 2005</p>
                                    </div>

                                    <div className="flex justify-between font-medium">
                                        <div className="space-y-1">
                                            <p className="font-bold">To,</p>
                                            <p className="inline-block border-b border-dashed border-orange-300 bg-orange-50/50 px-2 text-[#e9671c]">The Public Information Officer,</p>
                                            <p className="mt-1 block w-64 border-b border-dashed border-orange-300 bg-orange-50/50 px-2 text-[#e9671c]">Urban Development Authority, Delhi</p>
                                        </div>
                                        <div className="text-right text-sm">
                                            <p><span className="font-bold">Date:</span> June 12, 2024</p>
                                            <p><span className="font-bold">Place:</span> New Delhi</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 leading-relaxed text-slate-800">
                                        <p className="font-bold italic">Subject: <span className="font-normal underline decoration-orange-300 underline-offset-4 tracking-tight">Request for information regarding Project #402: North Corridor Expansion.</span></p>
                                        <p>Sir/Madam,</p>
                                        <p>In accordance with Section 6(1) of the RTI Act, 2005, I hereby request the following information as detailed below:</p>

                                        <div className="space-y-6 border-l-2 border-orange-100 pl-6 text-left">
                                            <div className="space-y-2">
                                                <p className="font-black text-sm uppercase tracking-widest text-[#e9671c]">1. Project Timeline:</p>
                                                <div className="rounded border border-orange-200 bg-orange-50 p-4 text-sm italic font-medium leading-relaxed shadow-sm">
                                                    Detailed schedule including original commencement date, current progress report, and revised completion deadline for Project #402.
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <p className="font-black text-sm uppercase tracking-widest text-[#e9671c]">2. Budget Allocation:</p>
                                                <div className="rounded border border-orange-200 bg-orange-50 p-4 text-sm italic font-medium leading-relaxed shadow-sm">
                                                    Breakdown of funds sanctioned, actual expenditure to date, and details of any cost overruns or budgetary reallocations.
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-24 text-right">
                                        <div className="inline-block space-y-4 text-center">
                                            <div className="flex h-12 w-48 items-center justify-center border border-dashed border-orange-200 bg-orange-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                                                Digital Signature Placeholder
                                            </div>
                                            <p className="font-serif text-lg font-black italic">Arjun Sharma</p>
                                            <p className="text-xs font-black uppercase tracking-widest text-slate-500">742, Sector 12, Dwarka, New Delhi</p>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>

                {/* ── Right Column: Sidebar Analytics ── */}
                <aside className="flex w-full flex-col gap-6 lg:w-80">
                    <div className="rounded-xl border border-orange-100 bg-white p-7 shadow-sm text-center">
                        <h3 className="mb-6 flex items-center justify-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-stone-400">
                            <Verified size={18} className="text-[#e9671c]" /> Compliance Meter
                        </h3>
                        <div className="relative size-32 mx-auto">
                            <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f1f5f9" strokeWidth="8" />
                                <circle cx="50" cy="50" r="40" fill="transparent" stroke="#e9671c" strokeWidth="8" strokeDasharray="251.2" strokeDashoffset="30.1" strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="font-serif text-3xl font-black italic text-slate-900 tracking-tighter">88%</span>
                                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Optimal</span>
                            </div>
                        </div>
                    </div>

                    {/* Action Section */}
                    <div className="flex flex-col gap-3">
                        <button
                            onClick={handleSubmit}
                            disabled={isSubmitted}
                            className={`flex w-full items-center justify-center gap-2 rounded-lg py-4 px-4 font-black text-xs uppercase tracking-widest text-white transition-all shadow-xl ${isSubmitted
                                    ? 'bg-emerald-500 shadow-emerald-100'
                                    : 'bg-[#e9671c] hover:bg-[#d15615] shadow-orange-200'
                                }`}
                        >
                            {isSubmitted ? (
                                <><CheckCircle size={20} /> Submitted to PIO</>
                            ) : (
                                <><Send size={20} /> Final Submit to PIO</>
                            )}
                        </button>

                        <div className="grid grid-cols-2 gap-3 pt-2">
                            <button className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-3 hover:bg-slate-50 text-[10px] font-black uppercase transition-colors">
                                <FileType size={18} className="text-red-500" /> Export PDF
                            </button>
                            <button className="flex flex-col items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white py-3 hover:bg-slate-50 text-[10px] font-black uppercase transition-colors">
                                <FileType size={18} className="text-blue-500" /> Export DOCX
                            </button>
                        </div>
                    </div>
                </aside>
            </main>
        </div>
    );
};

export default ResultsPage;