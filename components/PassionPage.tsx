import React, { useState } from 'react';
import type { User } from '../types';
import { signInWithGoogle } from '../services/authService';
import { GoogleIcon } from './Icons';


const passionPageStyle = `
    .artful-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
        gap: 1.5rem;
    }
    @media (min-width: 768px) {
        .artful-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
        }
        .artful-grid > div:nth-child(even) {
             margin-top: 2rem;
        }
    }
`;

interface PassionPageProps {
  onPassionSelect: (passion: string) => void;
  onNavigateToLogin: () => void;
  onLoginSuccess: (user: User) => void;
}

const passions = [
    { name: "Escritor/a", icon: "ink_pen" },
    { name: "Lector/a", icon: "book_2" },
    { name: "Poeta", icon: "auto_stories" },
    { name: "Filósofo/a", icon: "lightbulb" },
    { name: "Historiador/a", icon: "history_edu" },
    { name: "Narrador/a", icon: "campaign" },
    { name: "Artista Visual", icon: "palette" },
    { name: "Músico/a", icon: "music_note" },
    { name: "Viajero/a", icon: "travel_explore" },
    { name: "Otro", icon: "more_horiz" },
];

const PassionPage: React.FC<PassionPageProps> = ({ onPassionSelect, onNavigateToLogin, onLoginSuccess }) => {
  const [error, setError] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      const user = await signInWithGoogle();
      onLoginSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al iniciar sesión.');
    }
  };

  return (
    <>
      <style>{passionPageStyle}</style>
      <div className="container mx-auto px-6 py-12 md:py-20 animate-fadeInUp font-display">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-normal leading-tight tracking-[-0.033em]">Únete a la comunidad</h1>
           <p className="text-lg text-[var(--text-subtle)] mt-4">La forma más rápida de empezar es con Google. O, si lo prefieres, elige tu vocación creativa para personalizar tu experiencia.</p>
        </div>
        
        <div className="max-w-sm mx-auto flex flex-col items-center gap-4">
            <button onClick={handleGoogleSignIn} className="btn-google">
                <GoogleIcon />
                <span>Continuar con Google</span>
            </button>
             {error && <p className="text-xs text-center text-[var(--accent-rust)]">{error}</p>}
        </div>

        <div className="auth-separator my-10">O elige tu pasión</div>

        <div className="artful-grid max-w-4xl mx-auto">
          {passions.map((passion) => (
            <div key={passion.name}>
                <button
                onClick={() => onPassionSelect(passion.name)}
                className="group w-full h-full flex flex-col gap-4 p-6 text-center bg-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--bg-color)] focus:ring-[var(--accent-ocre)] border border-transparent transition-all duration-300 ease-in-out hover:transform hover:scale-105 hover:shadow-xl hover:border-[var(--border-color)]"
                >
                <div className="flex h-24 w-24 items-center justify-center rounded-lg mx-auto">
                    <span className="material-symbols-outlined text-7xl text-[var(--accent-ocre)] transition-transform duration-300 group-hover:scale-110" style={{fontVariationSettings: "'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 48"}}>{passion.icon}</span>
                </div>
                <div>
                    <p className="text-xl font-medium leading-normal">{passion.name}</p>
                </div>
                </button>
            </div>
          ))}
        </div>
        <div className="text-center mt-20">
            <button onClick={onNavigateToLogin} className="font-ui text-sm text-[var(--text-primary)]/80 underline transition-colors hover:text-[var(--accent-ocre)]">
              Ya tengo una cuenta
            </button>
        </div>
      </div>
    </>
  );
};

export default PassionPage;