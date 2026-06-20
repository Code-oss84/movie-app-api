'use client';

import { useRouter, useSearchParams } from 'next/navigation';

const genres = [
    { id: '', name: 'All genres' },
    { id: '28', name: 'Action' },
    { id: '35', name: 'Comedy' },
    { id: '18', name: 'Drama' },
    { id: '27', name: 'Horror' },
    { id: '878', name: 'Sci-Fi' },
];

export default function GenreFilter() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentGenre = searchParams.get('genre') || '';

    const handleFilter = (genreId: string) => {
        const params = new URLSearchParams(searchParams);
        if (genreId) {
            params.set('genre', genreId);
            params.delete('query');
        } else {
            params.delete('genre');
        }
        router.replace(`/?${params.toString()}`);
    };

    return (
        <div className="relative">
            <span className="absolute -top-2 left-3 px-1 bg-[#14120F] text-[9px] font-mono uppercase tracking-[0.2em] text-[#8C8473] z-10">
                Category
            </span>
            <select
                value={currentGenre}
                onChange={(e) => handleFilter(e.target.value)}
                className="appearance-none px-4 py-3 pr-9 bg-[#1F1B16] border border-[#8C8473]/30 text-sm text-[#EDE4CC] font-mono focus:outline-none focus:border-[#C99A3D] cursor-pointer min-w-[160px]"
            >
                {genres.map((g) => (
                    <option key={g.id} value={g.id} className="bg-[#1F1B16]">
                        {g.name}
                    </option>
                ))}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#8C8473] text-xs">
                ▾
            </span>
        </div>
    );
}
