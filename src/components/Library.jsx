import React from 'react';
import GenreFilter from './GenreFilter';
import MovieList from './MovieList';

const Library = ({
    library,
    selectedGenre,
    onSelectGenre,
    onDelete
}) => {
    // Flatten library for 'All' view or filter by selected genre
    let moviesToDisplay = [];

    if (selectedGenre === 'All') {
        Object.values(library).forEach(genreMovies => {
            moviesToDisplay = [...moviesToDisplay, ...genreMovies];
        });
    } else {
        moviesToDisplay = library[selectedGenre] || [];
    }

    return (
        <div className="mt-5">
            <h2 className="mb-4">My Movie Library</h2>
            <GenreFilter selectedGenre={selectedGenre} onSelectGenre={onSelectGenre} />
            <MovieList
                movies={moviesToDisplay}
                onMovieAction={onDelete}
                actionLabel="Delete"
                showGenreSelect={false}
            />
        </div>
    );
};

export default Library;
