import Link from "next/link";
import { Movie } from "@/lib/types";

const posterGradients = [
  "from-amber-900/80 to-rose-900/80",
  "from-blue-900/80 to-indigo-900/80",
  "from-emerald-900/80 to-teal-900/80",
  "from-violet-900/80 to-purple-900/80",
  "from-orange-900/80 to-red-900/80",
  "from-cyan-900/80 to-sky-900/80",
  "from-fuchsia-900/80 to-pink-900/80",
  "from-lime-900/80 to-green-900/80",
];

const accentColors = [
  "text-amber-400",
  "text-blue-400",
  "text-emerald-400",
  "text-violet-400",
  "text-orange-400",
  "text-cyan-400",
  "text-fuchsia-400",
  "text-lime-400",
];

export default function MovieCard({ movie }: { movie: Movie }) {
  const idx = movie.id % posterGradients.length;
  const initial = movie.title.charAt(0);

  return (
    <Link
      href={`/movies/${movie.id}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-700 hover:shadow-2xl hover:shadow-black/50"
    >
      <div
        className={`relative flex h-56 items-center justify-center bg-gradient-to-br ${posterGradients[idx]} overflow-hidden`}
      >
        <img
          src={movie.poster}
          alt={movie.title}
          className="absolute inset-0 h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/20 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between z-10">
          <span className="rounded-md bg-black/50 px-2 py-0.5 text-xs text-zinc-300 backdrop-blur-sm">
            {movie.year}
          </span>
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-amber-400 backdrop-blur-sm">
            <svg className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {movie.rating}
          </span>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={`text-base font-bold leading-tight transition-colors duration-300 group-hover:${accentColors[idx]}`}
          >
            {movie.title}
          </h3>
        </div>
        <p className="mt-0.5 text-xs text-zinc-500">{movie.director}</p>

        <div className="mt-3 flex flex-wrap gap-1">
          {movie.genre.slice(0, 3).map((g) => (
            <span
              key={g}
              className="rounded-full bg-zinc-800 px-2 py-0.5 text-[10px] text-zinc-400 transition-colors group-hover:bg-zinc-700"
            >
              {g}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
