import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const API_KEY = "54afeaa1";

const TrendingAndUpcoming = () => {
  const [trending, setTrending] = useState([]);
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=movie&page=1`)
      .then((res) => setTrending(res.data.Search || []));

    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=2024&page=1`)
      .then((res) => setUpcoming(res.data.Search || []));
  }, []);

  return (
    <div className="bg-gradient-to-b from-[#5b0000] to-[#2a0000] px-6 md:px-20 py-12 text-white">

      {/* ================= TRENDING ================= */}
      <h2 className="text-xl font-semibold mb-4 border-b border-white/20 pb-2">
        Trending Movie Near You
      </h2>

      <div className="flex gap-4 overflow-x-auto mb-10">
        {trending.slice(0, 4).map((movie) => (
          <div
            key={movie.imdbID}
            className="min-w-[260px] h-[140px] rounded-xl overflow-hidden bg-black/60 hover:scale-105 transition"
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/500x300"
              }
              alt={movie.Title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* ================= UPCOMING ================= */}
      <h2 className="text-xl font-semibold mb-6">Upcoming</h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {upcoming.slice(0, 5).map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-black/70 rounded-xl overflow-hidden hover:scale-105 transition"
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450"
              }
              alt={movie.Title}
              className="h-56 w-full object-cover"
            />

            <div className="p-3 text-center">
              <Link
                to={`/movie/${movie.imdbID}`}
                className="bg-black/80 border border-white/20 text-white px-4 py-1 rounded-md text-sm hover:bg-red-600 transition"
              >
                Book Now
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default TrendingAndUpcoming;
