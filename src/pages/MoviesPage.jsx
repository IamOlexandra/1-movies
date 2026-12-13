import { useEffect, useState } from "react";
import { options } from "../options";
import { Link } from "react-router-dom";

export default function MoviesPage({setFrom1 = () => {}}) {
    useEffect(() => {
        setFrom1("/movies");
    }, []);
    const [search, setSearch] = useState("");
    const [movies, setMovies] = useState(null);
    function handleChange(event) {
        setSearch(event.currentTarget.value);
    }
    async function getMovies() {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${search}&include_adult=true&language=en-US&page=1`, options);
            const data = await response.json();
            setMovies(data.results);
        } catch(error) {
            console.error(error);
        }
    }
    return (
        <main>
            <h1>Movies</h1>
            <input value={search} onChange={event => handleChange(event)}/>
            <button onClick={getMovies}>Search</button>
            <ul>
                {movies && movies.map(movie => (<li key={movie.id}><Link to={`/movies/${movie.id}`}>{movie.title}</Link></li>))}
            </ul>
        </main>
    );
}