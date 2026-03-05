import React from 'react';
import { Landmark } from 'lucide-react';

const LoadingSpinner = () => (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#f8f7f6]/80 backdrop-blur-sm">
        <div className="relative flex items-center justify-center">
            {/* Outer spinning ring */}
            <div className="h-20 w-20 animate-spin rounded-full border-4 border-stone-200 border-t-[#e9671c]"></div>
            {/* Inner static icon */}
            <div className="absolute text-[#e9671c]">
                <Landmark size={32} />
            </div>
        </div>
        <p className="mt-4 font-serif text-sm font-bold uppercase tracking-[0.3em] text-[#1A1A1A] animate-pulse">
            Syncing Institutional Data...
        </p>
    </div>
);

export default LoadingSpinner;