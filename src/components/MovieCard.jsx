import React, { useState } from 'react';

const MovieCard = ({ movie, onAction, actionLabel, showGenreSelect }) => {
    const [selectedGenre, setSelectedGenre] = useState('');

    const handleAction = () => {
        if (showGenreSelect && !selectedGenre) {
            alert('Please select a genre');
            return;
        }
        onAction(movie, selectedGenre);
        setSelectedGenre(''); // Reset after adding
    };

    const poster = movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450?text=No+Poster';

    return (
        <div className="col-md-3 mb-4">
            <div className="card h-100">
                <img src={poster} className="card-img-top" alt={movie.Title} style={{ height: '400px', objectFit: 'cover' }} />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{movie.Title}</h5>
                    <p className="card-text">Year: {movie.Year}</p>

                    <div className="mt-auto">
                        {showGenreSelect && (
                            <select
                                className="form-select mb-2"
                                value={selectedGenre}
                                onChange={(e) => setSelectedGenre(e.target.value)}
                            >
                                <option value="">Select Genre</option>
                                <option value="Action">Action</option>
                                <option value="Drama">Drama</option>
                                <option value="Comedy">Comedy</option>
                                <option value="Sci-Fi">Sci-Fi</option>
                                <option value="Horror">Horror</option>
                                <option value="Romance">Romance</option>
                            </select>
                        )}

                        <button
                            className={`btn w-100 ${actionLabel === 'Delete' ? 'btn-danger' : 'btn-primary'}`}
                            onClick={handleAction}
                        >
                            {actionLabel}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
