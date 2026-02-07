import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import MovieList from './components/MovieList';
import Library from './components/Library';
import { searchMovies } from './services/omdbService';

function App() {
  const [searchResults, setSearchResults] = useState([]);
  const [library, setLibrary] = useState({});
  const [searchError, setSearchError] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedLibraryGenre, setSelectedLibraryGenre] = useState('All');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  // Load library from localStorage on mount
  useEffect(() => {
    const savedLibrary = localStorage.getItem('movieLibrary');
    if (savedLibrary) {
      setLibrary(JSON.parse(savedLibrary));
    }
  }, []);

  // Sync library to localStorage whenever it changes
  useEffect(() => {
    if (Object.keys(library).length > 0) {
      localStorage.setItem('movieLibrary', JSON.stringify(library));
    }
  }, [library]);

  const handleSearch = async (term) => {
    setSearchLoading(true);
    setSearchError('');
    setSearchResults([]);
    setSelectedMovie(null); // Reset selection on new search

    try {
      const data = await searchMovies(term);
      if (data.Response === 'True') {
        // OMDB returns first 10 by default
        setSearchResults(data.Search);
      } else {
        setSearchError(data.Error);
      }
    } catch (error) {
      setSearchError('An error occurred while fetching movies.');
    } finally {
      setSearchLoading(false);
    }
  };

  const addToLibrary = (movie, genre) => {
    // Check for duplicates across all genres
    let isDuplicate = false;
    Object.values(library).forEach(genreList => {
      if (genreList.some(m => m.imdbID === movie.imdbID)) {
        isDuplicate = true;
      }
    });

    if (isDuplicate) {
      alert('This movie is already in your library!');
      return;
    }

    setLibrary(prevLibrary => {
      const genreList = prevLibrary[genre] || [];
      return {
        ...prevLibrary,
        [genre]: [...genreList, movie]
      };
    });

    alert(`${movie.Title} added to ${genre} library!`);
  };

  const deleteFromLibrary = (movie, genre = null) => {
    // If genre is not provided (which might happen if we just pass the movie object), 
    // we need to find which genre it belongs to.
    // However, the delete button is in the Library view where we might know the context,
    // OR we just search through all genres.

    setLibrary(prevLibrary => {
      const newLibrary = { ...prevLibrary };

      // Strategy: iterate through all genres and remove the movie with the matching imdbID
      Object.keys(newLibrary).forEach(g => {
        newLibrary[g] = newLibrary[g].filter(m => m.imdbID !== movie.imdbID);
      });

      return newLibrary;
    });
  };

  return (
    <div className="App">
      <Navbar />
      <div className="container">

        {/* Search Section */}
        <div className="row justify-content-center">
          <div className="col-md-8 text-center">
            <h2>Search Movies</h2>
            <SearchBar onSearch={handleSearch} />
          </div>
        </div>

        {/* Search Results */}
        {searchLoading && <div className="text-center my-4"><div className="spinner-border text-primary" role="status"></div></div>}

        {searchError && <div className="alert alert-danger">{searchError}</div>}

        {searchResults.length > 0 && (
          <div
            className="mb-5 p-4 rounded"
            style={{
              background: selectedMovie
                ? `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url(${selectedMovie.Poster}) no-repeat center center / cover`
                : 'linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d)',
              transition: 'background 0.5s ease-in-out',
              color: 'white' // Ensure text is white on backgrounds
            }}
          >
            <h3>Search Results</h3>
            <p>Click a card to verify the dynamic background!</p>
            <MovieList
              movies={searchResults}
              onMovieAction={addToLibrary}
              actionLabel="Add to Library"
              showGenreSelect={true}
              onSelectMovie={setSelectedMovie}
              selectedMovie={selectedMovie}
            />
          </div>
        )}

        {/* Library Section */}
        <hr />
        <Library
          library={library}
          selectedGenre={selectedLibraryGenre}
          onSelectGenre={setSelectedLibraryGenre}
          onDelete={deleteFromLibrary}
        />
      </div>
    </div>
  );
}

export default App;
