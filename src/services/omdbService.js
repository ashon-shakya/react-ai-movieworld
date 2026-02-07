import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

export const searchMovies = async (searchTerm) => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                s: searchTerm,
                apikey: API_KEY,
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching data from OMDB:', error);
        throw error;
    }
};
