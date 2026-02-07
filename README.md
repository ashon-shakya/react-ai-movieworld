# MovieWorld

MovieWorld is a React-based movie search and personal library application. Users can search for movies using the OMDB API and save them to their personal library grouped by genre.

## Features

- **Search**: Find movies by title using the OMDB API.
- **Library**: Save your favorite movies to a persistent local library.
- **Genre Organization**: Categorize saved movies (Action, Drama, Comedy, etc.).
- **Filtering**: Easily filter your library view by genre.
- **Persistence**: Your library is saved to the browser's Local Storage.

## Tech Stack

- React (Vite)
- Bootstrap 5
- Axios
- OMDB API

## Setup Instructions

1.  **Clone/Download** the repository.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Configure Environment Variables**:
    - Open `.env` file.
    - Add your OMDB API key:
      ```
      VITE_OMDB_API_KEY=your_api_key_here
      ```
    - If you don't have a key, get one [here](https://www.omdbapi.com/apikey.aspx).
4.  **Run the application**:
    ```bash
    npm run dev
    ```
5.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

- `src/components`: Reusable UI components (MovieCard, SearchBar, Navbar, etc.).
- `src/services`: API handling logic.
- `src/App.jsx`: Main application logic and state management.
