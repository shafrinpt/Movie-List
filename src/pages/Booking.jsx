import { useLocation, useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";

const Booking = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#5b0000] text-white">
        <p>No booking data found</p>
      </div>
    );
  }

  const { movie, poster, date, time, theatre } = state;

  return (
    <div className="min-h-screen bg-[#5b0000] flex items-center justify-center px-4">
      <div className="bg-[#8b0015] p-10 rounded-3xl text-white text-center w-[360px] shadow-2xl">

        <div className="w-16 h-16 bg-green-500 rounded-full mx-auto flex items-center justify-center mb-4 text-2xl">
          ✔
        </div>

        <h2 className="text-xl font-semibold mb-1">
          Booking Successful
        </h2>

        <p className="text-sm mb-4 opacity-90">{movie}</p>

        {poster && (
          <img
            src={poster}
            alt={movie}
            className="w-40 mx-auto rounded-xl mb-4"
          />
        )}

        <div className="text-sm mb-4 space-y-1">
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Time:</strong> {time}</p>
          <p className="text-xs opacity-80">{theatre}</p>
        </div>

        <div className="bg-white p-4 rounded-xl inline-block mb-6">
          <QRCode
            size={128}
            value={`${movie} | ${date} | ${time} | ${theatre}`}
          />
        </div>

        <button
          onClick={() => navigate("/")}
          className="w-full bg-red-600 py-3 rounded-lg hover:bg-red-700 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default Booking;
