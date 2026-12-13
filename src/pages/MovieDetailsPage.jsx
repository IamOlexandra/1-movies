import { Link, NavLink, Outlet, useParams } from "react-router-dom";
import styled from "styled-components";
import { options } from "../options";
import { useEffect, useState } from "react";

const StyledLink = styled(NavLink)`
    background-color: blue;
    color: white;

    &.active {
      background-color: orange;
    }
`;


export default function MovieDetailsPage({from1}) {
    const [movie, setMovie] = useState();
    const params = useParams();
    async function getMovieDetails() {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/movie/${params.movieId}?language=en-US`, options);
            const data = await response.json();
            setMovie(data);
            console.log(data);
        } catch(error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getMovieDetails();
    }, []);
    return (
        <main>
            {from1 && (<Link to={from1}>Go back</Link>)}
            {movie && (
                <>
                    <h1>{movie.title} ({movie.release_date.slice(0, 4)})</h1>
                    <img src={"https://image.tmdb.org/t/p/w300" + movie.poster_path} alt={movie.title}/>
                    <p>User score: {movie.vote_average * 10}%</p>
                    <p>Overview: {movie.overview}</p>
                    <p>Genres: {movie.genres.map((genre, index) => index !== movie.genres.length - 1 ? (
                        <span key={genre.id}>{genre.name}, </span>
                        ) : (
                        <span key={genre.id}>{genre.name}</span>
                        ))}</p>
                    <StyledLink to="reviews">Reviews</StyledLink>
                    <StyledLink to="cast">Cast</StyledLink>
                    <Outlet/>
                </>
            )}
        </main>
    );
}