import React from 'react';
import { Link } from 'react-router-dom';

const GameCard = ({ game }) => {
    return (
        <Link to={`/game/${game.id}`} className="block group">
            <div className="card-glass relative overflow-hidden h-[400px] flex flex-col">
                <div
                    className="h-2/3 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${game.background_image})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between relative z-10 bg-gradient-to-t from-[#1e1e1e] to-transparent">
                    <div>
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex gap-1 flex-wrap">
                                {game.parent_platforms?.map(({ platform }) => (
                                    <span key={platform.id} className="text-[10px] uppercase tracking-wider text-gray-400">
                                        {platform.name}
                                    </span>
                                ))}
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded ${game.metacritic >= 80 ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                                    game.metacritic >= 60 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                                        'bg-gray-700 text-gray-400'
                                }`}>
                                {game.metacritic || 'N/A'}
                            </span>
                        </div>
                        <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors line-clamp-2">
                            {game.name}
                        </h3>
                    </div>

                    <div className="mt-2 flex items-center justify-between text-sm text-gray-400 border-t border-white/10 pt-3">
                        <span>📅 {new Date(game.released).getFullYear()}</span>
                        <span className="group-hover:translate-x-1 transition-transform">Ver más →</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default GameCard;
