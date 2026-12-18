import { useParams } from "react-router-dom";
import { options } from "../options";
import { useEffect, useState } from "react";

export default function Cast() {
    const [cast, setCast] = useState(null);
    const [castAmount, setCastAmount] = useState(null);
    const params = useParams();
    async function getMovieCast() {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/movie/${params.movieId}/credits?language=en-US&page=1`, options);
            const data = await response.json();
            setCast(data.cast.slice(41));
            setCastAmount(data.cast.length);
        } catch(error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getMovieCast();
    }, []);
    return (
        <div>
            <h2>Cast</h2>
            <ul>
                {cast && (
                    <>
                        {cast.map(person => (<li key={person.id}>
                            <h2>{person.name} ({person.known_for_department})</h2>
                            {person.profile_path && <img src={"https://image.tmdb.org/t/p/w200" + person.profile_path} alt={person.name}/>}
                        </li>))}
                        {castAmount > 40 && <p>And {castAmount - 40} more...</p>}
                    </>
                )}
            </ul>
        </div>
    );
}