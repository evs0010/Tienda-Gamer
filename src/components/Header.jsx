import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const [busqueda, setBusqueda] = useState('');
    const navigate = useNavigate();

    const realizarBusqueda = (e) => {
        e.preventDefault();
        if (busqueda.trim()) {
            navigate(`/games?search=${busqueda}`);
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-lg border-b border-white/10">
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/home" className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600 tracking-tighter hover:scale-105 transition-transform">
                    Tienda <span className="text-white">Gamer</span>
                </Link>

                <nav className="hidden md:flex items-center space-x-8">
                    <Link to="/home" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Inicio</Link>
                    <Link to="/games" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Explorar</Link>
                    <Link to="/login" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Login</Link>
                </nav>

                <form onSubmit={realizarBusqueda} className="md:w-64">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Buscar juegos..."
                            className="w-full bg-white/5 border border-white/10 rounded-full py-2 px-4 pl-10 text-sm focus:outline-none focus:bg-white/10 focus:ring-1 focus:ring-purple-500 transition-all text-white placeholder-gray-500"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                        <svg className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </form>
            </div>
        </header>
    );
};

export default Header;
