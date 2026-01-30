import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getGameDetails } from '../services/api';
import Header from '../components/Header';

const GameDetails = () => {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                const data = await getGameDetails(id);
                setGame(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetail();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen bg-gray-900 flex items-center justify-center">
            <div className="animate-spin h-12 w-12 border-4 border-purple-500 rounded-full border-t-transparent"></div>
        </div>
    );

    if (!game) return <div>No encontrado</div>;

    return (
        <>
            <Header />
            <div className="min-h-screen bg-[#121212] text-white">
                {/* Hero Background using pseudo-element style or just absolute div */}
                <div className="relative h-[50vh] w-full">
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${game.background_image})` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent"></div>
                </div>

                <main className="container mx-auto px-6 -mt-32 relative z-10 pb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                        {/* Left Column: Title & Info */}
                        <div className="lg:col-span-2">
                            <nav className="text-sm text-gray-400 mb-4 flex gap-2">
                                <Link to="/home" className="hover:text-white">Inicio</Link> /
                                <Link to="/games" className="hover:text-white">Juegos</Link> /
                                <span className="text-white">{game.name}</span>
                            </nav>

                            <div className="flex items-center justify-between mb-4">
                                <h1 className="text-5xl font-bold leading-tight">{game.name}</h1>
                                <button
                                    onClick={() => setIsFavorite(!isFavorite)}
                                    className={`p-3 rounded-full border transition-all ${isFavorite ? 'bg-red-500 border-red-500 text-white' : 'bg-white/5 border-white/20 text-gray-400 hover:text-white'}`}
                                >
                                    <svg className="w-6 h-6" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>
                            </div>

                            <div className="flex gap-4 mb-8">
                                <span className="px-4 py-1 bg-white/10 rounded-full font-bold">{new Date(game.released).toLocaleDateString()}</span>
                                <span className="px-4 py-1 bg-white/10 rounded-full font-bold">★ {game.rating}</span>
                                <span className="px-4 py-1 bg-white/10 rounded-full font-bold">🕐 {game.playtime} hs</span>
                            </div>

                            <h3 className="text-2xl font-bold mb-4">Sobre el juego</h3>
                            <div
                                className="prose prose-invert prose-lg text-gray-300 leading-relaxed"
                                dangerouslySetInnerHTML={{ __html: game.description }}
                            />
                        </div>

                        {/* Right Column: Sidebar Stats */}
                        <div className="space-y-8 mt-12 lg:mt-0">
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <h3 className="text-xl font-bold mb-4 text-gray-200">Plataformas</h3>
                                <div className="flex flex-wrap gap-2">
                                    {game.parent_platforms?.map(({ platform }) => (
                                        <span key={platform.id} className="px-3 py-1 bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded-lg text-sm">
                                            {platform.name}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                <h3 className="text-xl font-bold mb-4 text-gray-200">Géneros</h3>
                                <div className="flex flex-wrap gap-2">
                                    {game.genres?.map(genre => (
                                        <span key={genre.id} className="px-3 py-1 bg-pink-500/20 text-pink-300 border border-pink-500/30 rounded-lg text-sm">
                                            {genre.name}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {game.website && (
                                <a href={game.website} target="_blank" rel="noopener noreferrer" className="block text-center btn-primary w-full">
                                    Visitar Web Oficial
                                </a>
                            )}
                        </div>

                    </div>
                </main>
            </div>
        </>
    );
};

export default GameDetails;
