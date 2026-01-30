import React, { useEffect, useState } from 'react';
import { getPopularGames } from '../services/api';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const Home = () => {
    const [popularGames, setPopularGames] = useState([]);
    const [loading, setLoading] = useState(true);

    const sliderRef = React.useRef(null);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const data = await getPopularGames();
                if (data && data.results) {
                    setPopularGames(data.results.slice(0, 5)); // Top 5 para el slider
                }
            } catch (error) {
                console.error("Failed to fetch games", error);
            } finally {
                setLoading(false);
            }
        };
        fetchGames();
    }, []);

    // Auto-play carousel logic
    useEffect(() => {
        if (loading || popularGames.length === 0) return;

        const interval = setInterval(() => {
            if (sliderRef.current) {
                const { scrollLeft, clientWidth, scrollWidth } = sliderRef.current;
                // Si llegamos al final, volver al principio, si no, avanzar uno
                // Usamos un pequeño margen de error para la detección del final
                if (scrollLeft + clientWidth >= scrollWidth - 10) {
                    sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    sliderRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
                }
            }
        }, 5000); // Cambiar cada 5 segundos

        return () => clearInterval(interval);
    }, [loading, popularGames]);

    return (
        <>
            <Header />
            <main className="pt-20 min-h-screen">
                {/* Hero Slider Section */}
                <section className="relative h-[600px] w-full overflow-hidden">
                    {loading ? (
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                        </div>
                    ) : (
                        <div
                            ref={sliderRef}
                            className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
                        >
                            {popularGames.map((game) => (
                                <div key={game.id} className="min-w-full h-full relative snap-center flex-shrink-0">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${game.background_image})` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                                    <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
                                        <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                                            {game.name}
                                        </h2>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {game.genres.map(g => (
                                                <span key={g.id} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/20">
                                                    {g.name}
                                                </span>
                                            ))}
                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs font-bold">
                                                {game.rating} ★
                                            </span>
                                        </div>
                                        <Link
                                            to={`/game/${game.id}`}
                                            className="btn-primary inline-block"
                                        >
                                            Ver Detalles
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}


                </section>

                {/* Search Promo Section */}
                <section className="py-24 px-6 container mx-auto text-center">
                    <h3 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 mb-6">
                        Encuentra tu próxima aventura
                    </h3>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
                        Explora una base de datos masiva de videojuegos. Filtra por género, busca tus títulos favoritos y descubre joyas ocultas.
                    </p>
                    <Link to="/games" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/50">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        Explorar Catálogo
                    </Link>
                </section>
            </main>
        </>
    );
};

export default Home;
