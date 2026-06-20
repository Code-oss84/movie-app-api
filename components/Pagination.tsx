'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

export default function Pagination() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const currentPage = Number(searchParams.get('page')) || 1;

    const totalPages = 13;

    const handlePageChange = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', pageNumber.toString());
        replace(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="flex justify-center items-center gap-6 py-12 mt-6 border-t border-[#8C8473]/15">
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage <= 1}
                className="flex items-center gap-1 px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#8C8473]/30 text-[#EDE4CC] hover:border-[#C99A3D] hover:text-[#C99A3D] disabled:opacity-30 disabled:hover:border-[#8C8473]/30 disabled:hover:text-[#EDE4CC] disabled:cursor-not-allowed transition-colors"
            >
                <ChevronLeft size={14} /> Prior drawer
            </button>

            <span className="font-mono text-xs tracking-wider text-[#8C8473] uppercase">
                Drawer <span className="text-[#C99A3D]">{String(currentPage).padStart(2, '0')}</span> of {totalPages}
            </span>

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
                className="flex items-center gap-1 px-4 py-2 text-xs font-mono uppercase tracking-wider border border-[#8C8473]/30 text-[#EDE4CC] hover:border-[#C99A3D] hover:text-[#C99A3D] disabled:opacity-30 disabled:hover:border-[#8C8473]/30 disabled:hover:text-[#EDE4CC] disabled:cursor-not-allowed transition-colors"
            >
                Next drawer <ChevronRight size={14} />
            </button>
        </div>
    );
}
