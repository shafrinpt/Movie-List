import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const API_KEY = "54afeaa1";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);

  const [params] = useSearchParams();
  const search = params.get("q") || "avengers";

  // Reset page when search changes
  useEffect(() => {
    setPage(1);
  }, [search]);

  useEffect(() => {
    setLoading(true);

    axios
      .get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}&page=${page}`
      )
      .then((res) => {
        setMovies(res.data.Search || []);
        setTotal(Number(res.data.totalResults) || 0);
      })
      .finally(() => setLoading(false));
  }, [search, page]);

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="bg-black min-h-screen text-white pt-24 px-6 md:px-16">

      <h2 className="text-2xl mb-6">
        Results for <span className="text-red-500">“{search}”</span>
      </h2>

      {/* Loading */}
      {loading && (
        <p className="text-gray-400">Loading movies...</p>
      )}

      {/* Empty */}
      {!loading && movies.length === 0 && (
        <p className="text-gray-400">No movies found.</p>
      )}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {movies.map((movie) => (
          <Link
            to={`/movie/${movie.imdbID}`}
            key={movie.imdbID}
            className="bg-[#111] rounded-xl overflow-hidden hover:scale-105 transition"
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.Title}
              className="h-64 w-full object-cover"
            />

            <div className="p-3">
              <p className="font-semibold line-clamp-1">
                {movie.Title}
              </p>
              <p className="text-sm text-gray-400">
                {movie.Year}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-6 mt-10">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-4 py-2 bg-gray-800 rounded disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-4 py-2 bg-gray-800 rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieList;
