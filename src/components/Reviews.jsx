import { useParams } from "react-router-dom";
import { options } from "../options";
import { useEffect, useState } from "react";

export default function Reviews() {
    const [reviews, setReviews] = useState(null);
    const params = useParams();
    async function getMovieReviews() {
        try {
            const response = await fetch(`https://api.themoviedb.org/3/movie/${params.movieId}/reviews?language=en-US&page=1`, options);
            const data = await response.json();
            setReviews(data.results);
        } catch(error) {
            console.error(error);
        }
    }
    useEffect(() => {
        getMovieReviews();
    }, []);

    return (
        <div>
            <h2>Reviews</h2>
            <ul>
                {reviews && (
                    reviews.map(review => (<li key={review.id}>
                        <h2>By {review.author}:</h2>
                        {review.author_details.rating && <p>Rating: {review.author_details.rating}</p>}
                        <p>{review.content}</p>
                    </li>))
                )}
            </ul>
        </div>
    );
}