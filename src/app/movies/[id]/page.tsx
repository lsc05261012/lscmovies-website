import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllMovies, getMovieById } from "@/lib/movies";

export function generateStaticParams() {
  return getAllMovies().map((m) => ({ id: String(m.id) }));
}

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

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const movie = getMovieById(Number(id));
  if (!movie) notFound();

  const idx = movie.id % posterGradients.length;
  const initial = movie.title.charAt(0);

  const ratingStars = Math.round(movie.rating / 2);
  const fullStars = ratingStars;
  const hasHalf = movie.rating % 2 >= 1;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/#movies"
        className="animate-fade-in-up mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-300"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        返回列表
      </Link>

      <div className="animate-fade-in-up overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900">
        <div className="grid gap-0 md:grid-cols-5">
          <div className="md:col-span-2">
            <div
              className={`relative flex h-80 items-center justify-center bg-gradient-to-br ${posterGradients[idx]} md:h-full`}
            >
              <span className="select-none text-9xl font-black tracking-tighter text-white/15">
                {initial}
              </span>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-zinc-900/20" />
            </div>
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8 md:col-span-3">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-white sm:text-3xl">
                  {movie.title}
                </h1>
                <p className="mt-1 text-sm text-zinc-500">{movie.originalTitle}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5 rounded-xl bg-amber-500/10 px-3 py-1.5 ring-1 ring-amber-500/20">
                <svg className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="text-lg font-bold text-amber-400">{movie.rating}</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {movie.genre.map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400"
                >
                  {g}
                </span>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <InfoRow label="导演" value={movie.director} />
              <InfoRow label="年份" value={String(movie.year)} />
              <InfoRow label="片长" value={movie.duration} />
              <InfoRow label="国家" value={movie.country} />
              <InfoRow label="语言" value={movie.language} />
              <InfoRow label="评分" value={`${movie.rating} / 10`} />
            </div>

            <div className="mt-4 flex gap-0.5">
              {Array.from({ length: fullStars }).map((_, i) => (
                <svg key={i} className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              {hasHalf && (
                <svg className="h-4 w-4 text-amber-400" viewBox="0 0 20 20">
                  <defs>
                    <linearGradient id="halfStar">
                      <stop offset="50%" stopColor="currentColor" />
                      <stop offset="50%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <path
                    fill="url(#halfStar)"
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="animate-fade-in-up mt-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              剧情简介
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-300">
              {movie.description}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              演员阵容
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {movie.cast.map((actor) => (
                <span
                  key={actor}
                  className="rounded-lg bg-zinc-800 px-3 py-1.5 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
                >
                  {actor}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
              影片信息
            </h2>
            <dl className="mt-3 space-y-3 text-sm">
              <SideInfoRow label="导演" value={movie.director} />
              <SideInfoRow label="上映年份" value={String(movie.year)} />
              <SideInfoRow label="片长" value={movie.duration} />
              <SideInfoRow label="国家" value={movie.country} />
              <SideInfoRow label="语言" value={movie.language} />
              <SideInfoRow label="类型" value={movie.genre.join(" / ")} />
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium text-zinc-200">{value}</dd>
    </div>
  );
}

function SideInfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <dt className="text-zinc-500">{label}</dt>
      <dd className="text-right text-zinc-200">{value}</dd>
    </div>
  );
}
