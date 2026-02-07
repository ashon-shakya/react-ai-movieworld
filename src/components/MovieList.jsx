import React from 'react';
import MovieCard from './MovieCard';

const MovieList = ({ movies, onMovieAction, actionLabel, showGenreSelect }) => {
    if (!movies || movies.length === 0) {
        return <p className="text-center">No movies to display.</p>;
    }

    return (
        <div className="row">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.imdbID}
                    movie={movie}
                    onAction={onMovieAction}
                    actionLabel={actionLabel}
                    showGenreSelect={showGenreSelect}
                />
            ))}
        </div>
    );
};

export default MovieList;
