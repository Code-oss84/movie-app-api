import { getMovie, getTopRatedMovies } from '@/lib/tmdb';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Calendar, Clock, ChevronLeft } from 'lucide-react';
import ShareButton from '@/components/ShareButton';

export async function generateStaticParams() {
    const movies = await getTopRatedMovies();
    return movies.map((movie) => ({
        id: movie.id.toString(),
    }));
}

type Props = {
    params: Promise<{ id: string }>
}

export default async function MoviePage({ params }: Props) {
    const resolvedParams = await params;
    const id = resolvedParams.id;
    const movie = await getMovie(id);
    const imageBase = 'https://image.tmdb.org/t/p/original';

    const hours = Math.floor(movie.runtime / 60);
    const minutes = movie.runtime % 60;
    const catalogNo = String(movie.id).padStart(6, '0');

    return (
        <div className="min-h-screen bg-[#14120F] text-[#EDE4CC] pb-24">
            <div className="relative h-[55vh] w-full overflow-hidden">
                <Image
                    src={`${imageBase}${movie.backdrop_path}`}
                    alt={movie.title}
                    fill
                    className="object-cover opacity-40 grayscale-[30%]"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14120F] via-[#14120F]/70 to-[#14120F]/10" />

                <div className="absolute top-6 left-6 z-10">
                    <Link
                        href="/"
                        className="flex items-center gap-2 bg-[#1F1B16]/80 backdrop-blur-md px-4 py-2 border border-[#8C8473]/30 text-xs font-mono tracking-wider uppercase hover:border-[#C99A3D]/60 hover:text-[#C99A3D] transition-colors"
                    >
                        <ChevronLeft size={16} /> Return to archive
                    </Link>
                </div>

                <div className="absolute top-6 right-6 z-10 font-mono text-[10px] tracking-[0.2em] text-[#8C8473] uppercase">
                    File No. {catalogNo}
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 md:px-10 -mt-28 relative z-10">
                <div className="flex flex-col md:flex-row gap-10">

                    <div className="shrink-0 mx-auto md:mx-0">
                        <div className="relative w-56 md:w-64 aspect-[2/3] border border-[#8C8473]/30 bg-[#1F1B16] p-2 shadow-2xl shadow-black/60">
                            <div className="relative w-full h-full overflow-hidden">
                                <Image
                                    src={`${imageBase}${movie.poster_path}`}
                                    alt={movie.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="absolute -top-2 -left-2 w-8 h-4 bg-[#EDE4CC]/10 border border-[#EDE4CC]/20 rotate-[-20deg]" />
                            <span className="absolute -bottom-2 -right-2 w-8 h-4 bg-[#EDE4CC]/10 border border-[#EDE4CC]/20 rotate-[-20deg]" />
                        </div>
                    </div>

                    <div className="flex-1 pt-2 md:pt-16 text-center md:text-left">
                        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-[#C99A3D] mb-3">
                            Catalog entry
                        </p>
                        <h1
                            className="text-4xl md:text-6xl leading-[1.05] mb-3"
                            style={{ fontFamily: 'Fraunces, serif', fontWeight: 600 }}
                        >
                            {movie.title}
                        </h1>
                        {movie.tagline && (
                            <p
                                className="text-lg text-[#8C8473] italic mb-8"
                                style={{ fontFamily: 'Fraunces, serif' }}
                            >
                                “{movie.tagline}”
                            </p>
                        )}

                        <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-10">
                            <div className="-rotate-6 inline-flex items-center gap-1.5 px-3 py-1 border border-[#9C3D2E] text-[#9C3D2E] font-mono text-sm tracking-wide">
                                <Star size={14} fill="currentColor" />
                                {movie.vote_average.toFixed(1)} / 10
                            </div>
                            <ShareButton />
                        </div>

                        <dl className="max-w-md mx-auto md:mx-0 space-y-2 mb-10 font-mono text-sm">
                            <div className="flex items-baseline gap-2">
                                <dt className="text-[#8C8473] flex items-center gap-2 shrink-0">
                                    <Calendar size={13} /> Released
                                </dt>
                                <span className="flex-1 border-b border-dotted border-[#8C8473]/30 -translate-y-1" />
                                <dd className="text-[#EDE4CC]">{movie.release_date}</dd>
                            </div>
                            <div className="flex items-baseline gap-2">
                                <dt className="text-[#8C8473] flex items-center gap-2 shrink-0">
                                    <Clock size={13} /> Runtime
                                </dt>
                                <span className="flex-1 border-b border-dotted border-[#8C8473]/30 -translate-y-1" />
                                <dd className="text-[#EDE4CC]">{hours}h {minutes}m</dd>
                            </div>
                        </dl>

                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-10">
                            {movie.genres.map((g: any) => (
                                <span
                                    key={g.id}
                                    className="px-3 py-1 text-xs font-mono uppercase tracking-wide border border-[#8C8473]/30 text-[#8C8473]"
                                >
                                    {g.name}
                                </span>
                            ))}
                        </div>

                        <div className="max-w-2xl border-t border-[#8C8473]/20 pt-6">
                            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-[#C99A3D] mb-3">
                                Synopsis
                            </h3>
                            <p className="text-[#c9c2af] leading-relaxed">{movie.overview}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
