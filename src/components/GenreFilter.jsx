import React from 'react';

const genres = ['All', 'Action', 'Drama', 'Comedy', 'Sci-Fi', 'Horror', 'Romance'];

const GenreFilter = ({ selectedGenre, onSelectGenre }) => {
    return (
        <div className="mb-4 d-flex flex-wrap gap-2">
            {genres.map((genre) => (
                <button
                    key={genre}
                    className={`btn ${selectedGenre === genre ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => onSelectGenre(genre)}
                >
                    {genre}
                </button>
            ))}
        </div>
    );
};

export default GenreFilter;
