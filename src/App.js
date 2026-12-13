import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import Reviews from "./components/Reviews";
import Cast from "./components/Cast";
import { useState } from "react";

function App() {
  const [from1, setFrom1] = useState("");
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<HomePage setFrom1={setFrom1}/>}/>
        <Route path="/movies" element={<MoviesPage setFrom1={setFrom1}/>}/>
        <Route path="/movies/:movieId" element={<MovieDetailsPage from1={from1}/>}>
          <Route path="reviews" element={<Reviews/>}/>
          <Route path="cast" element={<Cast/>}/>
        </Route>
        <Route path="*" element={<HomePage/>}/>
      </Routes>
    </div>
  );
}

export default App;
