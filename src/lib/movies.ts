import { Movie } from "./types";
import fs from "fs";
import path from "path";

const moviesPath = path.join(
  process.cwd(),
  "src",
  "data",
  "movies.json"
);

export function getAllMovies(): Movie[] {
  const data = fs.readFileSync(moviesPath, "utf-8");
  return JSON.parse(data) as Movie[];
}

export function getMovieById(id: number): Movie | undefined {
  return getAllMovies().find((m) => m.id === id);
}
