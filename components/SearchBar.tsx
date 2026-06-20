'use client';

import { Search } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SearchBar() {
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const handleSearch = (term: string) => {
        const params = new URLSearchParams(searchParams);
        if (term) {
            params.set('query', term);
        } else {
            params.delete('query');
        }
        replace(`/?${params.toString()}`);
    };

    return (
        <div className="relative w-full max-w-md">
            <span className="absolute -top-2 left-3 px-1 bg-[#14120F] text-[9px] font-mono uppercase tracking-[0.2em] text-[#8C8473] z-10">
                Search request
            </span>
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-[#8C8473]">
                <Search className="w-4 h-4" />
            </div>
            <input
                type="text"
                className="block w-full py-3 pl-9 pr-3 text-sm bg-[#1F1B16] border border-[#8C8473]/30 text-[#EDE4CC] placeholder-[#8C8473]/60 font-mono focus:outline-none focus:border-[#C99A3D]"
                placeholder="Title, year, keyword…"
                onChange={(e) => {
                    setTimeout(() => handleSearch(e.target.value), 300);
                }}
                defaultValue={searchParams.get('query')?.toString()}
            />
        </div>
    );
}
