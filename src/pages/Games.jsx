import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { buscarJuegos, obtenerJuegosPopulares } from '../services/api';
import Header from '../components/Header';
import TarjetaJuego from '../components/GameCard';

const Games = () => {
    const [parametrosBusqueda] = useSearchParams();
    const busqueda = parametrosBusqueda.get('search');
    const [juegos, setJuegos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [pagina, setPagina] = useState(1);

    useEffect(() => {
        setPagina(1);
    }, [busqueda]);

    useEffect(() => {
        const obtenerJuegos = async () => {
            setCargando(true);
            try {
                const datos = busqueda
                    ? await buscarJuegos(busqueda, pagina)
                    : await obtenerJuegosPopulares(pagina);

                if (datos && datos.results) {
                    setJuegos(datos.results);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setCargando(false);
            }
        };

        window.scrollTo({ top: 0, behavior: 'smooth' });
        obtenerJuegos();
    }, [busqueda, pagina]);

    return (
        <>
            <Header />
            <main className="pt-24 pb-12 min-h-screen container mx-auto px-4">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">
                        {busqueda ? `Búsqueda: "${busqueda}"` : 'Explorar Juegos'}
                    </h1>
                    <p className="text-gray-400">
                        {busqueda ? `Mostrando resultados para tu búsqueda` : 'Los juegos más populares y mejor valorados actualmente'}
                    </p>
                </div>

                {cargando ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="h-[400px] rounded-2xl bg-white/5 animate-pulse"></div>
                        ))}
                    </div>
                ) : juegos.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                            {juegos.map(juego => (
                                <TarjetaJuego key={juego.id} game={juego} />
                            ))}
                        </div>

                        <div className="flex justify-center items-center gap-4">
                            <button
                                onClick={() => setPagina(prev => Math.max(prev - 1, 1))}
                                disabled={pagina === 1}
                                className={`px-6 py-2 rounded-full font-bold transition-all ${pagina === 1
                                        ? 'bg-white/5 text-gray-500 cursor-not-allowed'
                                        : 'bg-white/10 text-white hover:bg-white/20 hover:scale-105'
                                    }`}
                            >
                                ← Anterior
                            </button>

                            <span className="text-gray-400 font-medium">Página {pagina}</span>

                            <button
                                onClick={() => setPagina(prev => prev + 1)}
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


