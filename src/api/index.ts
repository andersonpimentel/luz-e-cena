import type { Movie } from "../types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001";

export const getMovies = async (): Promise<Movie[]> => {
    const response = await fetch(`${BASE_URL}/movies`);
    
    if (!response.ok) {
        throw new Error(`Failed to fetch movies: ${response.status}`);
    }
    
    return response.json();
}