import { Link } from "react-router-dom";

const Hero = ({ movies }) => {
  return (
    <section className="relative min-h-screen bg-[#5b0000] overflow-hidden">

      {/* Background Image */}
      <img
        src="/banner.png"
        alt="Hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#5b0000] via-[#5b0000]/60 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 px-6 py-16">
        <div className="w-full max-w-[1664px] mx-auto flex flex-col">

          {/* ================= HERO TEXT ================= */}
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Spider man <br /> No Way Home
            </h1>

            <div className="flex items-center gap-3 text-sm text-gray-300 mt-4">
              <span className="bg-yellow-500 text-black px-2 py-[2px] text-xs rounded">
                IMDb
              </span>
              <span>8.2</span>
              <span>• 2021</span>
              <span>• 1h 55min</span>
              <span>• Sci-Fi</span>
            </div>

            <p className="text-gray-300 text-sm mt-4 leading-relaxed">
              Sclerisque sed ultricies tristique. Mi in vivamus aliquam varius eu felis.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex gap-4 mt-6">
              <button className="border border-white/60 px-6 py-3 rounded-lg hover:bg-white hover:text-black transition">
                Watch trailer
              </button>

              <Link
                to="/movies"
                className="bg-red-600 px-6 py-3 rounded-lg hover:bg-red-700 transition"
              >
                ▶ Watch now
              </Link>
            </div>
          </div>

          {/* SPACING */}
          <div className="mt-14 md:mt-20" />

          {/* ================= MOVIE STRIP ================= */}
          <div>

            {/* Arrows */}
            <div className="flex items-center gap-3 mb-4 relative z-20">
              <button className="w-9 h-9 border border-white/40 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
                ‹
              </button>
              <button className="w-9 h-9 border border-white/40 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
                ›
              </button>
            </div>

            {/* Horizontal Cards */}
            <div className="flex gap-6 overflow-x-auto pb-10">

              {movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="relative min-w-[180px] h-[300px] rounded-2xl overflow-hidden shadow-xl group"
                >
                  {/* Poster */}
                  <img
                    src={
                      movie.Poster !== "N/A"
                        ? movie.Poster
                        : "https://via.placeholder.com/300x450?text=No+Image"
                    }
                    alt={movie.Title}
                    className="w-full h-full object-cover"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition z-10" />

                  {/* Book Now */}
                  <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition">
                    <Link
                      to={`/movie/${movie.imdbID}`}
                      className="bg-white text-black text-sm px-6 py-3 rounded-lg font-semibold shadow-lg"
                    >
                      Book Now
                    </Link>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-0 w-full text-center text-sm text-gray-200 bg-black/70 py-2 z-30">
                    {movie.Title}
                  </div>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
