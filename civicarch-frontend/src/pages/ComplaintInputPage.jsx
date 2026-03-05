import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom'; // Import the navigation hook
import {
    LayoutDashboard,
    Gavel,
    BrainCircuit,
    FileText,
    Mic,
    Image as ImageIcon,
    Paperclip,
    Upload,
    BarChart3,
    Bell,
    Sparkles,
    ChevronRight,
    X
} from 'lucide-react';
import { API_URL } from '../config';

const ComplaintInputPage = () => {
    const [activeTab, setActiveTab] = useState('text');
    const [complaintText, setComplaintText] = useState(''); // capture user input
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [uploadingFiles, setUploadingFiles] = useState(false);
    const [uploadStatus, setUploadStatus] = useState('');
    const fileInputRef = useRef(null);
    const navigate = useNavigate(); // Initialize the navigate function

    const handleBrowseFiles = () => {
        fileInputRef.current?.click();
    };

    const handleFileSelect = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        setSelectedFiles(files);
        setUploadingFiles(true);
        setUploadStatus('Uploading...');

        try {
            const formData = new FormData();
            files.forEach((file) => formData.append('files', file));

            const response = await fetch(`${API_URL}/upload_pdfs/`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) throw new Error(`Upload failed: ${response.status}`);
            
            const data = await response.json();
            setUploadStatus(`✓ ${files.length} file(s) uploaded successfully`);
            setTimeout(() => setUploadStatus(''), 3000);
        } catch (err) {
            console.error('Upload error:', err);
            setUploadStatus(`✗ Upload failed: ${err.message}`);
            setTimeout(() => setUploadStatus(''), 3000);
        } finally {
            setUploadingFiles(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleRemoveFile = (index) => {
        setSelectedFiles(selectedFiles.filter((_, i) => i !== index));
    };

    const handleRunAnalysis = () => {
        // make sure there is some text to send
        if (!complaintText.trim()) {
            return; // optionally show a warning/toast in the future
        }
        // navigate to processing page and pass complaint along via state
        navigate('/processing', { state: { complaint: complaintText } });
    };

    return (
        <div className="min-h-screen bg-[#f8f7f6] font-sans text-slate-900 page-transition">
            {/* Navigation Header */}
            <header className="sticky top-0 z-50 flex items-center justify-between border-b border-orange-100 bg-white/80 px-6 py-4 backdrop-blur-md lg:px-20">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e9671c] text-white">
                        <LayoutDashboard size={24} />
                    </div>
                    <h2 className="font-serif text-xl font-bold tracking-tight">
                        CivicArch <span className="text-[#e9671c]">AI</span>
                    </h2>
                </div>

                <nav className="hidden flex-1 justify-center gap-8 md:flex">
                    <a href="#" className="border-b-2 border-[#e9671c] pb-1 text-sm font-semibold text-slate-900">AI Architect</a>
                    <a href="#" className="text-sm font-medium text-slate-500 hover:text-[#e9671c]">Dashboard</a>
                    <a href="#" className="text-sm font-medium text-slate-500 hover:text-[#e9671c]">Legal Archive</a>
                </nav>

                <div className="flex items-center gap-4">
                    <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                        <Bell size={20} />
                    </button>
                    <div className="h-10 w-10 overflow-hidden rounded-full border border-orange-200 bg-orange-50">
                        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbGQ_6HvML8V7cyTGjxqoKbr64RnlCk5WqHBtGcBysa_nsXDVubgsRCnAyj5FmVTyF1h0mUgqMsJiTGlXHtn0ZCZ61YRdj2OmBF-3u72LO4CPoSIdqdsp77DZhN-C26Hc1NkiS5hoDNeO_HpU_fLFmQUx13Q2W0RfhLIFO1jo2r7G3Dd6g8kzQYiLkx2fa8GmFSaz3bjwdHxjiUEdd2Ne_NmPqXbl3qulgUBvUagA2QOYwluQilcbGnPpQhg00WNek5oozjDHTfg" alt="User" />
                    </div>
                </div>
            </header>

            <main className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-6 py-8 lg:flex-row lg:px-20">
                {/* Left Section: Input Form */}
                <section className="flex flex-1 flex-col gap-6">
                    <div className="space-y-1">
                        <h1 className="font-serif text-3xl font-bold text-slate-900">Lodge a Grievance</h1>
                        <p className="text-slate-500">Our AI Architect will analyze your complaint for legal compliance and departmental routing.</p>
                    </div>

                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                        {/* Tabs */}
                        <div className="flex border-b border-slate-100">
                            {[
                                { id: 'text', icon: FileText, label: 'Text Input' },
                                { id: 'voice', icon: Mic, label: 'Voice' },
                                { id: 'docs', icon: ImageIcon, label: 'Image/Docs' }
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`flex flex-1 items-center justify-center gap-2 py-4 text-sm font-semibold transition-all ${activeTab === tab.id
                                        ? 'border-b-2 border-[#e9671c] bg-orange-50/30 text-[#e9671c]'
                                        : 'text-slate-500 hover:bg-slate-50'
                                        }`}
                                >
                                    <tab.icon size={18} /> {tab.label}
                                </button>
                            ))}
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="relative">
                                <textarea
                                    value={complaintText}
                                    onChange={(e) => setComplaintText(e.target.value)}
                                    className="w-full min-h-[280px] rounded-lg border-none bg-slate-50 p-5 text-lg leading-relaxed focus:ring-2 focus:ring-[#e9671c]/20 outline-none placeholder:text-slate-400"
                                    placeholder="Describe the issue in detail. Include dates, locations, and involved parties for a more accurate AI assessment..."
                                />
                                <div className="absolute bottom-4 right-4 flex gap-2">
                                    <button className="rounded-full border border-slate-200 bg-white p-2 text-slate-400 shadow-sm hover:text-[#e9671c]">
                                        <Mic size={18} />
                                    </button>
                                    <button className="rounded-full border border-slate-200 bg-white p-2 text-slate-400 shadow-sm hover:text-[#e9671c]">
                                        <Paperclip size={18} />
                                    </button>
                                </div>
                            </div>

                            {/* Upload Zone */}
                            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-8 text-center">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-100 text-[#e9671c]">
                                    <Upload size={24} />
                                </div>
                                <div>
                                    <p className="font-semibold">Upload supporting documents</p>
                                    <p className="text-sm text-slate-500">PDF, PNG, or JPG up to 10MB</p>
                                </div>
                                <button
                                    onClick={handleBrowseFiles}
                                    disabled={uploadingFiles}
                                    className="mt-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50 disabled:opacity-50"
                                >
                                    {uploadingFiles ? 'Uploading...' : 'Browse Files'}
                                </button>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    accept=".pdf,.png,.jpg,.jpeg"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                />
                                {uploadStatus && (
                                    <p className={`text-sm font-medium ${uploadStatus.startsWith('✓') ? 'text-green-600' : 'text-red-600'}`}>
                                        {uploadStatus}
                                    </p>
                                )}
                            </div>

                            {/* Selected Files List */}
                            {selectedFiles.length > 0 && (
                                <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                                    <p className="mb-2 text-sm font-semibold text-blue-900">Selected Files ({selectedFiles.length})</p>
                                    <div className="space-y-2">
                                        {selectedFiles.map((file, idx) => (
                                            <div key={idx} className="flex items-center justify-between rounded bg-white p-2">
                                                <span className="text-sm text-slate-700">
                                                    {file.name} ({(file.size / 1024).toFixed(1)} KB)
                                                </span>
                                                <button
                                                    onClick={() => handleRemoveFile(idx)}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Action Button: triggers handleRunAnalysis */}
                            <button
                                onClick={handleRunAnalysis}
                                disabled={!complaintText.trim()}
                                className={`flex w-full items-center justify-center gap-2 rounded-lg py-4 font-bold text-white shadow-lg shadow-orange-200 transition-transform active:scale-[0.98] ${complaintText.trim() ? 'bg-[#e9671c]' : 'bg-slate-400 cursor-not-allowed'}`}
                            >
                                <BarChart3 size={20} /> Run AI Analysis
                            </button>
                        </div>
                    </div>
                </section>

                {/* Right Section: AI Insights */}
                <aside className="flex w-full flex-col gap-6 lg:w-[400px]">
                    <h2 className="flex items-center gap-2 font-serif text-xl font-bold">
                        <Sparkles className="text-[#e9671c]" size={20} /> Analysis Insight
                    </h2>

                    <div className="space-y-4">
                        {/* Compliance Score Gauge */}
                        <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                            <h3 className="mb-4 self-start text-[10px] font-bold uppercase tracking-widest text-slate-400">Compliance Score</h3>
                            <div className="relative h-32 w-32">
                                <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                                    <circle cx="18" cy="18" r="16" fill="none" className="stroke-slate-100" strokeWidth="3" />
                                    <circle
                                        cx="18" cy="18" r="16" fill="none"
                                        className="stroke-[#e9671c]"
                                        strokeWidth="3"
                                        strokeDasharray="92, 100"
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold">9.2</span>
                                    <span className="text-[10px] font-black text-slate-400 uppercase">out of 10</span>
                                </div>
                            </div>
                            <p className="mt-4 text-center text-xs italic text-slate-500 leading-relaxed">
                                "Highly compliant: Complaint contains sufficient evidence and specific citations."
                            </p>
                        </div>

                        {/* AI Reasoning */}
                        <div className="rounded-xl border border-[#e9671c]/20 bg-orange-50/50 p-5 shadow-sm">
                            <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#e9671c]">
                                <BrainCircuit size={14} /> AI Reasoning
                            </div>
                            <p className="text-sm leading-relaxed text-slate-700">
                                Based on keywords <span className="font-medium text-slate-900">"pothole"</span>, <span className="font-medium text-slate-900">"damages"</span>, and <span className="font-medium text-slate-900">"main street"</span>, the system identified a breach of public safety liability. Increased priority to <span className="font-bold text-[#e9671c]">Critical</span>.
                            </p>
                        </div>
                    </div>
                </aside>
            </main>

            <footer className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 bg-white px-6 py-6 text-slate-500 md:flex-row lg:px-20">
                <p className="text-sm">© 2024 CivicArch AI. Licensed for Municipal Authority Use Only.</p>
                <div className="flex gap-6 text-xs font-medium">
                    <a href="#" className="hover:text-[#e9671c]">Privacy Policy</a>
                    <a href="#" className="hover:text-[#e9671c]">Legal Terms</a>
                    <a href="#" className="hover:text-[#e9671c]">API Status</a>
                </div>
            </footer>
        </div>
    );
};

export default ComplaintInputPage;