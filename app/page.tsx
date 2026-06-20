import { getTopRatedMovies, searchMovies, getMoviesByGenre } from '@/lib/tmdb';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Ticket } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import GenreFilter from '@/components/GenreFilter';
import Pagination from '@/components/Pagination';

type Props = {
  searchParams: Promise<{ query?: string; genre?: string; page?: string }>;
};

export default async function Home({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const query = resolvedSearchParams?.query || '';
  const genre = resolvedSearchParams?.genre || '';
  const page = Number(resolvedSearchParams?.page) || 1;

  let movies;
  let title;
  let eyebrow;

  if (query) {
    movies = await searchMovies(query, page);
    title = `“${query}”`;
    eyebrow = 'Search request';
  } else if (genre) {
    movies = await getMoviesByGenre(genre, page);
    title = 'Filtered drawer';
    eyebrow = 'By category';
  } else {
    movies = await getTopRatedMovies(page);
    title = 'Top 250, ranked';
    eyebrow = 'Master catalog';
  }

  const imageBase = 'https://image.tmdb.org/t/p/w500';

  return (
    <main className="min-h-screen bg-[#14120F] text-[#EDE4CC] flex flex-col">
      {/* Masthead */}
      <header className="border-b border-[#8C8473]/20 bg-[#14120F]/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-[#C99A3D] mb-2">
              <Ticket size={12} strokeWidth={2.5} />
              Reel Archive
            </div>
            <h1
              className="text-4xl md:text-5xl text-[#EDE4CC]"
              style={{ fontFamily: 'Fraunces, serif', fontWeight: 600 }}
            >
              Cinema<span className="italic text-[#C99A3D]">Directory</span>
            </h1>
            <p className="mt-2 text-xs tracking-[0.15em] uppercase text-[#8C8473] font-mono">
              {eyebrow} — {title}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <GenreFilter />
            <SearchBar />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 w-full flex-1">
        {movies.length > 0 ? (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-10">
              {movies.map((movie, i) => {
                const catalogNo = String(movie.id).padStart(6, '0');
                return (
                  <Link
                    href={`/movie/${movie.id}`}
                    key={movie.id}
                    className="group relative block"
                  >
                    <div className="relative bg-[#1F1B16] border border-[#8C8473]/25 hover:border-[#C99A3D]/60 transition-all duration-300 hover:-translate-y-1">
                      {/* hole punch */}
                      <div className="absolute -top-2 left-4 w-3 h-3 rounded-full bg-[#14120F] border border-[#8C8473]/40 z-10" />

                      <div className="px-3 pt-4 pb-2 flex items-center justify-between font-mono text-[10px] tracking-wider text-[#8C8473]">
                        <span>FILM·{catalogNo}</span>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                      </div>

                      <div className="aspect-[2/3] relative mx-3 overflow-hidden border border-[#8C8473]/20">
                        {movie.poster_path ? (
                          <Image
                            src={`${imageBase}${movie.poster_path}`}
                            alt={movie.title}
                            fill
                            className="object-cover grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#14120F] flex items-center justify-center text-[#8C8473] text-xs font-mono text-center px-2">
                            NO STILL ON FILE
                          </div>
                        )}
                      </div>

                      <div className="p-3 pt-3 pb-4">
                        <h2
                          className="text-base leading-snug text-[#EDE4CC] group-hover:text-[#C99A3D] transition-colors line-clamp-2"
                          style={{ fontFamily: 'Fraunces, serif', fontWeight: 500 }}
                        >
                          {movie.title}
                        </h2>

                        <div className="flex items-center justify-between mt-3">
                          <span className="font-mono text-xs text-[#8C8473]">
                            {movie.release_date?.split('-')[0] || 'N/A'}
                          </span>
                          <span className="inline-flex items-center gap-1 -rotate-6 px-2 py-0.5 border border-[#9C3D2E] text-[#9C3D2E] text-[10px] font-mono tracking-wide">
                            <Star size={10} fill="currentColor" />
                            {movie.vote_average.toFixed(1)}
                          </span>
                        </div>
                      </div>

                      {/* perforated bottom edge */}
                      <div className="border-t border-dashed border-[#8C8473]/30 mx-3" />
                      <div className="h-2" />
                    </div>
                  </Link>
                );
              })}
            </div>

            <Pagination />
          </>
        ) : (
          <div className="text-center py-32">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#9C3D2E] mb-2">No match found</p>
            <p className="text-2xl" style={{ fontFamily: 'Fraunces, serif' }}>This drawer is empty.</p>
          </div>
        )}
      </div>
    </main>
  );
}
