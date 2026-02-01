const API_KEY = 'fb22120a3b054f06b1a91d6c807c16dd';
const BASE_URL = 'https://api.rawg.io/api';

export const obtenerJuegosPopulares = async (pagina = 1) => {
  try {
    const respuesta = await fetch(`${BASE_URL}/games?key=${API_KEY}&dates=2023-01-01,2024-12-31&ordering=-added&page_size=12&page=${pagina}`);
    if (!respuesta.ok) throw new Error('Error obteniendo juegos populares');
    return await respuesta.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const buscarJuegos = async (busqueda, pagina = 1) => {
  try {
    const respuesta = await fetch(`${BASE_URL}/games?key=${API_KEY}&search=${busqueda}&page_size=12&page=${pagina}`);
    if (!respuesta.ok) throw new Error('Error buscando juegos');
    return await respuesta.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const obtenerDetallesJuego = async (id) => {
  try {
    const respuesta = await fetch(`${BASE_URL}/games/${id}?key=${API_KEY}`);
    if (!respuesta.ok) throw new Error('Error obteniendo detalles del juego');
    return await respuesta.json();
  } catch (error) {
    console.error(error);
    return null;
  }
};
