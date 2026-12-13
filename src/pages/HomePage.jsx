import { useEffect, useState } from "react";
import { options } from "../options";
import { Link } from "react-router-dom";

export default function HomePage({setFrom1 = () => {}}) {
    const [movies, setMovies] = useState(null);
    async function getMovies() {
        try {
            const response = await fetch('https://api.themoviedb.org/3/trending/movie/day?language=en-US', options);
            const data = await response.json();
            setMovies(data.results);
        } catch(error) {
            console.error(error);
        }
    }
    useEffect(() => {
        setFrom1("/");
        getMovies();
    }, []);

    return (
        <main>
            <h1>Trending</h1>
            <ul>
                {movies && movies.map(movie => (<li key={movie.id}><Link to={`/movies/${movie.id}`}>{movie.title}</Link></li>))}
            </ul>
        </main>
    );
}