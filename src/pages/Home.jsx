import React, { useEffect, useState } from 'react';
import { obtenerJuegosPopulares } from '../services/api';
import Header from '../components/Header';
import { Link } from 'react-router-dom';

const Home = () => {
    const [juegosPopulares, setJuegosPopulares] = useState([]);
    const [cargando, setCargando] = useState(true);

    const sliderRef = React.useRef(null);

    useEffect(() => {
        const obtenerJuegos = async () => {
            try {
                const datos = await obtenerJuegosPopulares();
                if (datos && datos.results) {
                    setJuegosPopulares(datos.results.slice(0, 5));
                }
            } catch (error) {
                console.error("Error al obtener juegos", error);
            } finally {
                setCargando(false);
            }
        };
        obtenerJuegos();
    }, []);

    useEffect(() => {
        if (cargando || juegosPopulares.length === 0) return;

        const intervalo = setInterval(() => {
            if (sliderRef.current) {
                const { scrollLeft, clientWidth, scrollWidth } = sliderRef.current;
                if (scrollLeft + clientWidth >= scrollWidth - 10) {
                    sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    sliderRef.current.scrollBy({ left: clientWidth, behavior: 'smooth' });
                }
            }
        }, 5000);

        return () => clearInterval(intervalo);
    }, [cargando, juegosPopulares]);

    return (
        <>
            <Header />
            <main className="pt-20 min-h-screen">
                <section className="relative h-[600px] w-full overflow-hidden">
                    {cargando ? (
                        <div className="w-full h-full flex items-center justify-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
                        </div>
                    ) : (
                        <div
                            ref={sliderRef}
                            className="flex h-full overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
                        >
                            {juegosPopulares.map((juego) => (
                                <div key={juego.id} className="min-w-full h-full relative snap-center flex-shrink-0">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center"
                                        style={{ backgroundImage: `url(${juego.background_image})` }}
                                    ></div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                                    <div className="absolute bottom-0 left-0 p-8 md:p-16 w-full md:w-2/3">
                                        <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
                                            {juego.name}
                                        </h2>
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {juego.genres.map(g => (
                                                <span key={g.id} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/20">
                                                    {g.name}
                                                </span>
                                            ))}
                                            <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/30 rounded-full text-xs font-bold">
                                                {juego.rating} ★
                                            </span>
                                        </div>
                                        <Link
                                            to={`/game/${juego.id}`}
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
