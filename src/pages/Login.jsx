import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulación de login - aceptar cualquier cosa por ahora
        if (email && password) {
            localStorage.setItem('isAuthenticated', 'true');
            navigate('/home');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

            <div className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-black/40 border border-t-white/20 border-l-white/10 border-r-black/20 border-b-black/40 backdrop-blur-xl shadow-2xl">
                <h2 className="text-4xl font-bold text-center mb-2 text-white tracking-tight">Bienvenido</h2>
                <p className="text-center text-gray-400 mb-8">Explora el universo de los videojuegos</p>

                <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 ml-1">Correo Electrónico</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="usuario@ejemplo.com"
                            className="w-full input-glass"
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300 ml-1">Contraseña</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full input-glass"
                            required
                        />
                    </div>

                    <button type="submit" className="w-full btn-primary py-3.5 mt-4">
                        Iniciar Sesión
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-400">
                    ¿No tienes cuenta? <span className="text-purple-400 cursor-pointer hover:underline">Regístrate gratis</span>
                </div>
            </div>
        </div>
    );
};

export default Login;
