'use client';

import { Share2, Check } from 'lucide-react';
import { useState } from 'react';

export default function ShareButton() {
    const [copied, setCopied] = useState(false);

    const handleShare = () => {
        navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-1.5 border border-[#8C8473]/30 text-[#EDE4CC] hover:border-[#C99A3D] hover:text-[#C99A3D] text-xs font-mono uppercase tracking-wider transition-colors"
        >
            {copied ? <Check size={14} className="text-[#7A9B6E]" /> : <Share2 size={14} />}
            {copied ? 'Copied to slip' : 'Copy citation'}
        </button>
    );
}
