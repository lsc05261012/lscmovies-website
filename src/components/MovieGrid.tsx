"use client";

import { useMemo, useState } from "react";
import { Movie } from "@/lib/types";
import MovieCard from "./MovieCard";
import SearchBox from "./SearchBox";

export default function MovieGrid({ movies }: { movies: Movie[] }) {
  const [query, setQuery] = useState("");
  const [activeGenre, setActiveGenre] = useState<string | null>(null);

  const allGenres = useMemo(() => {
    const set = new Set<string>();
    movies.forEach((m) => m.genre.forEach((g) => set.add(g)));
    return Array.from(set).sort();
  }, [movies]);

  const filtered = useMemo(() => {
    let result = movies;
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.director.toLowerCase().includes(q) ||
          m.genre.some((g) => g.toLowerCase().includes(q))
      );
    }
    if (activeGenre) {
      result = result.filter((m) => m.genre.includes(activeGenre));
    }
    return result;
  }, [movies, query, activeGenre]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <SearchBox value={query} onChange={setQuery} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveGenre(null)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
            activeGenre === null
              ? "bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30"
              : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300"
          }`}
        >
          全部
        </button>
        {allGenres.map((genre) => (
          <button
            key={genre}
            onClick={() => setActiveGenre(genre === activeGenre ? null : genre)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              activeGenre === genre
                ? "bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30"
                : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-300"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((movie, i) => (
          <div
            key={movie.id}
            className={`animate-fade-in-up stagger-${Math.min(i + 1, 10)}`}
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="mt-20 text-center">
          <svg className="mx-auto h-12 w-12 text-zinc-700" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <p className="mt-3 text-sm text-zinc-500">未找到匹配的电影</p>
        </div>
      )}
    </div>
  );
}
