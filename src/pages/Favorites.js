import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Favorites() {
    const [favorites, setFavorites] = useState([]);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFavorites = async () => {
            try {
                const { data } = await api.get('/favorites');
                setFavorites(data);
            } catch (err) {
                setError('Unauthorized. Please login again.');
            }
        };

        fetchFavorites();
    }, []);

    if (error) return <p>{error}</p>;
    console.log(favorites)
    return (
        <div>
            <h2>My Favorites</h2>
            <ul>
                {favorites.map((item) => (
                    <li key={item.id}>{item.movie_id}</li>
                ))}
            </ul>
        </div>
    );
}
