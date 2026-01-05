import { useEffect, useState } from "react";
import axios from "axios";
import Hero from "../components/Hero";
import TrendingAndUpcoming from "../components/TrendingAndUpcoming";

const API_KEY = "54afeaa1";

const Home = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=spiderman&page=1`)
      .then((res) => {
        setMovies(res.data.Search || []);
      });
  }, []);

  return (
    <div className="bg-black text-white min-h-screen">

      {/* HERO */}
      <Hero movies={movies} />

      {/* NO MARGIN HERE */}
      <TrendingAndUpcoming />

    </div>
  );
};

export default Home;
