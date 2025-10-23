import React, { useState, FormEvent } from 'react';
import type { User } from '../types';
import { login, signInWithGoogle } from '../services/authService';
import { GoogleIcon } from './Icons';

interface LoginPageProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToRegister: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateToRegister }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };
  
  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      const user = await signInWithGoogle();
      onLoginSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión.');
    }
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError("Todos los campos son obligatorios.");
      return;
    }
    try {
      const user = login(formData.email, formData.password);
      onLoginSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error desconocido.");
    }
  };
  
  const inputBaseClasses = "w-full bg-transparent border-0 border-b border-[var(--text-primary)]/20 focus:ring-0 focus:outline-none focus:border-b-[var(--text-primary)]/20 text-lg py-[0.9rem] pl-[1.2rem] pr-10 transition-colors duration-300 placeholder:text-[var(--text-primary)]/40";

  return (
    <main className="flex flex-1 items-center justify-center py-12 sm:py-20 px-4 animate-fadeInUp">
      <div className="w-full max-w-md space-y-6">
        <div>
          <h1 className="text-center text-4xl sm:text-5xl font-display font-bold leading-tight tracking-[-0.033em]">Iniciar Sesión</h1>
          <p className="mt-2 text-center text-[var(--text-subtle)]">Bienvenido de nuevo. Accede a tu cuenta.</p>
        </div>
        
        <div className="space-y-4">
          <button onClick={handleGoogleSignIn} className="btn-google">
            <GoogleIcon />
            <span>Iniciar sesión con Google</span>
          </button>

          <div className="auth-separator">O</div>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-6 rounded-md">
            <div className="relative input-underline-expand">
              <label htmlFor="email-address" className="flex flex-col">
                <span className="text-sm font-bold leading-normal pb-2 font-ui text-[var(--text-primary)]/80">Email</span>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={inputBaseClasses}
                  placeholder="Introduce tu email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="relative input-underline-expand">
              <label htmlFor="password" className="flex flex-col">
                <span className="text-sm font-bold leading-normal pb-2 font-ui text-[var(--text-primary)]/80">Contraseña</span>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    className={inputBaseClasses}
                    placeholder="Introduce tu contraseña"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-subtle)] hover:text-[var(--accent-ocre)]"
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between flex-wrap gap-y-2">
            <div className="flex items-center">
                <label className="flex items-center gap-x-2 cursor-pointer">
                    <input type="checkbox" className="h-4 w-4 rounded border-[#e5e1dc] dark:border-[#3a3226] bg-transparent text-[var(--accent-ocre)] checked:bg-[var(--accent-ocre)] checked:border-[var(--accent-ocre)] focus:ring-0 focus:ring-offset-0 focus:outline-none" />
                    <span className="text-sm font-normal leading-normal font-ui">Recordarme</span>
                </label>
            </div>
            <div className="text-sm">
              <a href="#" className="font-medium text-[var(--text-subtle)] hover:text-[var(--accent-ocre)] transition-colors font-ui">¿Olvidaste tu contraseña?</a>
            </div>
          </div>
          
          {error && <p className="text-xs text-center text-[var(--accent-rust)]">{error}</p>}

          <div>
            <button type="submit" className="group relative flex w-full justify-center rounded-lg border border-transparent bg-[var(--accent-ocre)] px-4 py-3 text-sm font-bold text-white shadow-sm shadow-[var(--accent-ocre)]/30 hover:shadow-lg hover:shadow-[var(--accent-ocre)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ocre)] focus:ring-offset-2 focus:ring-offset-[var(--bg-color)] transition-all font-ui">
              Iniciar Sesión
            </button>
          </div>

          <div className="text-center text-sm text-[var(--text-subtle)]">
            <p className="font-ui">¿No tienes una cuenta? <button type="button" onClick={onNavigateToRegister} className="font-bold text-[var(--accent-ocre)] hover:underline">Regístrate ahora</button></p>
          </div>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;