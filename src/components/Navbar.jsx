import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!query.trim()) return;
    navigate(`/movies?q=${query}`);
    setQuery("");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[9999] bg-black">
      <div className="flex items-center justify-between px-6 md:px-16 py-4 text-white">

        {/* LEFT: LOGO + LOCATION */}
        <div className="flex items-center gap-6">

          {/* LOGO */}
          <NavLink to="/" className="flex items-center gap-2">
            <span className="bg-red-600 text-xs font-bold px-3 py-1 rounded">
              NEW
            </span>
            <span className="text-red-500 font-bold tracking-wide">
              MOVIE
            </span>
          </NavLink>

          {/* LOCATION */}
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-300">
            <span className="text-red-500 text-lg">📍</span>
            <div className="leading-tight">
              <p className="font-medium text-white">Kozhikode</p>
              <p className="text-xs text-gray-400">Kerala</p>
            </div>
          </div>

        </div>

        {/* CENTER MENU */}
        <nav className="hidden md:flex items-center gap-12 text-sm">
          <NavLink to="/" className="nav-link">
            New Movie
          </NavLink>
          <NavLink to="/movies?type=genre" className="nav-link">
            Genre
          </NavLink>
          <NavLink to="/movies?type=country" className="nav-link">
            Country
          </NavLink>
          <NavLink to="/movies?type=movie" className="nav-link">
            Movie
          </NavLink>
          <NavLink to="/movies?type=series" className="nav-link">
            TV Series
          </NavLink>
        </nav>

        {/* RIGHT SEARCH */}
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="hidden md:block bg-transparent border-b border-white/30 outline-none text-sm px-1 w-32 focus:border-red-500"
          />
          <button
            onClick={handleSearch}
            className="text-xl hover:text-red-500 transition"
          >
            🔍
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
