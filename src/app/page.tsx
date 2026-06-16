import Link from "next/link";
import { getAllMovies } from "@/lib/movies";
import MovieGrid from "@/components/MovieGrid";

export default function Home() {
  const movies = getAllMovies();
  const spotlight = movies[movies.length % movies.length];

  return (
    <div>
      <section className="relative overflow-hidden border-b border-zinc-800 bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/10 via-transparent to-transparent" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="animate-fade-in-up max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-400 ring-1 ring-amber-500/20">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0h24v24H0z" fill="none" />
                <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
              </svg>
              影史经典
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              探索永恒经典
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
              每一部经典电影，都是一次穿越时空的旅程。
              这里有影史不朽之作，等待你的发现与重温。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#movies"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-amber-400 hover:shadow-lg hover:shadow-amber-500/25"
              >
                浏览片单
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
                </svg>
              </a>
            </div>
          </div>

          <div className="animate-fade-in-up mt-12 flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-2xl font-black text-amber-400">{movies.length}</span>
              <span>部经典</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-2xl font-black text-amber-400">1950s–2020s</span>
              <span>跨越年代</span>
            </div>
            <div className="flex items-center gap-2 text-zinc-500">
              <span className="text-2xl font-black text-amber-400">全球</span>
              <span>多元文化</span>
            </div>
          </div>
        </div>
      </section>

      <section id="movies" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <MovieGrid movies={movies} />
      </section>
    </div>
  );
}
