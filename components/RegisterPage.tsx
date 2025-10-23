import React, { useState, FormEvent } from 'react';
import type { User } from '../types';
import { register, signInWithGoogle } from '../services/authService';
import { GoogleIcon } from './Icons';

interface RegisterPageProps {
  passion: string;
  onRegisterSuccess: (user: User) => void;
  onNavigateToLogin: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ passion, onRegisterSuccess, onNavigateToLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      const user = await signInWithGoogle();
      onRegisterSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
      return setError("Todos los campos son obligatorios.");
    }
    if (formData.password !== formData.confirmPassword) {
      return setError("Las contraseñas no coinciden.");
    }
    if (formData.password.length < 6) {
      return setError("La contraseña debe tener al menos 6 caracteres.");
    }
    if (!agreed) {
      return setError("Debes aceptar los términos y condiciones.");
    }

    try {
      const newUser = register(formData.username, formData.email, formData.password, passion);
      onRegisterSuccess(newUser);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ocurrió un error desconocido.");
    }
  };

  return (
    <main className="flex-grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-fadeInUp">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight font-display">Crear una Cuenta</h1>
          <p className="mt-3 text-base text-[var(--text-primary)]/70">
            Únete como <span className="font-bold text-[var(--accent-ocre)]">{passion || 'Creativo'}</span> y comienza tu viaje.
          </p>
        </div>
        
        <div className="space-y-4">
           <button onClick={handleGoogleSignIn} className="btn-google">
                <GoogleIcon />
                <span>Registrarse con Google</span>
            </button>
            <div className="auth-separator">O</div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-6">
            <div className="relative">
              <label htmlFor="username" className="text-base font-medium text-[var(--text-primary)]/80 font-display">Nombre de Usuario</label>
              <input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleInputChange}
                placeholder="Ingresa tu nombre de usuario"
                className="form-input mt-2 block w-full border-0 border-b border-[var(--text-primary)]/20 bg-transparent px-1 pb-2 text-base placeholder:text-[var(--text-primary)]/40 focus:border-[var(--accent-ocre)] focus:ring-0 transition-colors duration-300 font-display"
              />
            </div>
            <div className="relative">
              <label htmlFor="email" className="text-base font-medium text-[var(--text-primary)]/80 font-display">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Ingresa tu correo electrónico"
                className="form-input mt-2 block w-full border-0 border-b border-[var(--text-primary)]/20 bg-transparent px-1 pb-2 text-base placeholder:text-[var(--text-primary)]/40 focus:border-[var(--accent-ocre)] focus:ring-0 transition-colors duration-300 font-display"
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="text-base font-medium text-[var(--text-primary)]/80 font-display">Contraseña</label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Ingresa tu contraseña (mín. 6 caracteres)"
                  className="form-input mt-2 block w-full border-0 border-b border-[var(--text-primary)]/20 bg-transparent pl-1 pr-10 pb-2 text-base placeholder:text-[var(--text-primary)]/40 focus:border-[var(--accent-ocre)] focus:ring-0 transition-colors duration-300 font-display"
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
            </div>
            <div className="relative">
              <label htmlFor="confirm-password" className="text-base font-medium text-[var(--text-primary)]/80 font-display">Confirmar Contraseña</label>
              <div className="relative">
                <input
                  id="confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirma tu contraseña"
                  className="form-input mt-2 block w-full border-0 border-b border-[var(--text-primary)]/20 bg-transparent pl-1 pr-10 pb-2 text-base placeholder:text-[var(--text-primary)]/40 focus:border-[var(--accent-ocre)] focus:ring-0 transition-colors duration-300 font-display"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-[var(--text-subtle)] hover:text-[var(--accent-ocre)]"
                  aria-label={showConfirmPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <span className="material-symbols-outlined">
                    {showConfirmPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <input id="terms" name="terms" type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} className="sr-only peer" />
            <label htmlFor="terms" className="relative flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded border-2 border-[var(--text-primary)]/50 peer-checked:border-[var(--accent-ocre)] peer-checked:bg-[var(--accent-ocre)] transition-colors">
              <span className="material-symbols-outlined text-sm text-white opacity-0 peer-checked:opacity-100 transition-opacity">check</span>
            </label>
            <label htmlFor="terms" className="ml-3 block text-sm text-[var(--text-primary)]/80 cursor-pointer font-ui">
              Acepto los <a href="#" className="font-medium text-[var(--accent-ocre)] hover:underline">Términos y Condiciones</a>
            </label>
          </div>

          {error && <p className="text-center text-sm text-[var(--accent-rust)]">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-lg border border-transparent bg-[var(--accent-ocre)] py-3 px-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-[var(--accent-ocre)]/30 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ocre)] focus:ring-offset-2 focus:ring-offset-[var(--bg-color)] transition-all duration-300 font-ui"
            >
              Registrarse
            </button>
          </div>
        </form>

        <p className="text-center text-sm text-[var(--text-primary)]/70 font-ui">
          ¿Ya tienes una cuenta?{' '}
          <button onClick={onNavigateToLogin} className="font-medium text-[var(--accent-ocre)] hover:underline">
            Iniciar Sesión
          </button>
        </p>
      </div>
    </main>
  );
};

export default RegisterPage;