import axios from "axios";
import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_KEY = "54afeaa1";

const TIMES = ["09:40 AM", "01:30 PM", "06:00 PM", "09:30 PM"];

const THEATRES = [
  { id: "t1", name: "Cinipolis Gokulam Mall Ariyadathpalam, Kozhikode" },
  { id: "t2", name: "Cinipolis Focus Mall Kozhikode" },
  { id: "t3", name: "Cinipolis HiLite Mall Kozhikode" },
];

const MovieDetails = () => {
  const { imdbID } = useParams();
  const navigate = useNavigate();
  const showtimeRef = useRef(null);

  const [movie, setMovie] = useState(null);
  const [selectedDate, setSelectedDate] = useState("15 Mon");
  const [selectedShow, setSelectedShow] = useState({
    theatreId: null,
    time: null,
  });

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`)
      .then((res) => setMovie(res.data));
  }, [imdbID]);

  if (!movie) return null;

  return (
    <div className="min-h-screen bg-[#5b0000] text-white">

      {/* TOP IMAGE */}
      <div className="relative h-[420px]">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 h-full flex items-end px-6 md:px-16 pb-10">
          <div className="flex gap-6 items-end">
            <img
              src={movie.Poster}
              className="w-44 rounded-xl shadow-xl"
            />

            <div>
              <h1 className="text-4xl font-bold mb-2">{movie.Title}</h1>

              <div className="flex flex-wrap gap-2 text-sm text-gray-300">
                <span className="border px-2 py-1 rounded">UA16+</span>
                <span>{movie.Genre}</span>
                <span>{movie.Runtime}</span>
                <span>{movie.Language}</span>
              </div>

              <button
                onClick={() =>
                  showtimeRef.current?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-4 bg-red-600 px-6 py-3 rounded-lg"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div ref={showtimeRef} className="px-6 md:px-16 py-10">

        <h2 className="text-xl font-semibold mb-2">About The Movie</h2>
        <p className="text-sm text-gray-200 max-w-4xl mb-8">
          {movie.Plot}
        </p>

        {/* DATE SELECT */}
        <div className="flex gap-4 mb-10">
          {["12 Fri", "13 Sat", "14 Sun", "15 Mon", "16 Thu", "17 Fri"].map(
            (d) => (
              <button
                key={d}
                onClick={() => setSelectedDate(d)}
                className={`px-4 py-2 rounded-lg text-sm ${
                  selectedDate === d
                    ? "bg-white text-black"
                    : "bg-black/40"
                }`}
              >
                {d}
              </button>
            )
          )}
        </div>

        {/* THEATRES */}
        {THEATRES.map((theatre) => (
          <div key={theatre.id} className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black font-bold">
                C
              </div>
              <div>
                <p className="font-semibold">{theatre.name}</p>
                <p className="text-xs text-gray-300">
                  2.5km Away • Non Refundable
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {TIMES.map((time) => {
                const isActive =
                  selectedShow.theatreId === theatre.id &&
                  selectedShow.time === time;

                return (
                  <button
                    key={time}
                    onClick={() =>
                      setSelectedShow({
                        theatreId: theatre.id,
                        time,
                      })
                    }
                    className={`rounded-xl py-4 text-sm transition ${
                      isActive
                        ? "bg-white text-black"
                        : "bg-black/40"
                    }`}
                  >
                    {time}
                    <div className="text-xs opacity-70">
                      Dolby 7.1
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM BAR */}
      {selectedShow.time && (
        <div className="fixed bottom-0 left-0 w-full bg-[#5b0000] border-t border-white/20 px-6 py-4 flex justify-between items-center">
          <p className="text-sm">
            Selected • 1 Seat • {selectedShow.time}
          </p>

          <button
            onClick={() =>
              navigate("/booking", {
                state: {
                  movie: movie.Title,
                  poster: movie.Poster,
                  date: selectedDate,
                  theatre: THEATRES.find(
                    (t) => t.id === selectedShow.theatreId
                  )?.name,
                  time: selectedShow.time,
                },
              })
            }
            className="bg-red-600 px-8 py-3 rounded-lg"
          >
            Proceed to Pay
          </button>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
