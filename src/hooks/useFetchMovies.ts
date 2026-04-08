import { useEffect, useState } from 'react'
import type { Movie } from '../types';
import { getMovies } from '../api';

const useFetchMovies = () => {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchMovies = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await getMovies();
            setMovies(response);
        } catch (error) {
            setError("Erro ao buscar filmes. Tente novamente mais tarde.");
            console.error('Error fetching movies:', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    return { movies, loading, error };
}

export default useFetchMovies
