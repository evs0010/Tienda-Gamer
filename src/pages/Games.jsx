import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchGames, getPopularGames } from '../services/api';
import Header from '../components/Header';
import GameCard from '../components/GameCard';

const Games = () => {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('search');
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);

    // Reset page when search query changes
    useEffect(() => {
        setPage(1);
    }, [query]);

    useEffect(() => {
        const fetchGames = async () => {
            setLoading(true);
            try {
                const data = query
                    ? await searchGames(query, page)
                    : await getPopularGames(page); // Reuse for default list

                if (data && data.results) {
                    setGames(data.results);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
        fetchGames();
    }, [query, page]);

    return (
        <>
            <Header />
            <main className="pt-24 pb-12 min-h-screen container mx-auto px-4">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        {query ? `Busqueda: "${query}"` : 'Explorar Juegos'}
                    </h1>
                    <p className="text-gray-400">
                        {query ? `Mostrando resultados para tu búsqueda` : 'Los juegos más populares y mejor valorados actualmente'}
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="h-[400px] rounded-2xl bg-white/5 animate-pulse"></div>
                        ))}
                    </div>
                ) : games.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                            {games.map(game => (
                                <GameCard key={game.id} game={game} />
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        <div className="flex justify-center items-center gap-4">
                            <button
                                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                                disabled={page === 1}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${page === 1
                                        ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                                        : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                                    }`}
                            >
                                ← Anterior
                            </button>

                            <span className="text-gray-400 font-medium">Página {page}</span>

                            <button
                                onClick={() => setPage(prev => prev + 1)}
                                className="px-6 py-2 rounded-full font-bold bg-white/10 text-white hover:bg-white/20 hover:scale-105 transition-all"
                            >
                                Siguiente →
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <h3 className="text-2xl text-gray-500 font-bold">No se encontraron juegos 😔</h3>
                        <p className="text-gray-600">Intenta con otros términos de búsqueda</p>
                    </div>
                )}
            </main>
        </>
    );
};

export default Games;
