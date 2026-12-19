import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import { lazy, useState } from "react";

const HomePage = lazy(() => import("./pages/HomePage"));
const MoviesPage = lazy(() => import("./pages/MoviesPage"));
const MovieDetailsPage = lazy(() => import("./pages/MovieDetailsPage"));
const Reviews = lazy(() => import("./components/Reviews"));
const Cast = lazy(() => import("./components/Cast"));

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
