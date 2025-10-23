import React, { useState, useEffect, useCallback, useRef } from 'react';
import HomePage from './components/HomePage';
import CreationPage from './components/CreationPage';
import SavedProverbsPage from './components/SavedProverbsPage';
import SharePage from './components/SharePage';
import PassionPage from './components/PassionPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { SunIcon, MoonIcon, LogoIcon } from './components/Icons';
import type { Page, ProverbMode, ProverbResult, User } from './types';
import { getCurrentUser, logout } from './services/authService';

const UserProfile: React.FC<{ user: User; onLogout: () => void; onNavigate: (page: Page) => void; }> = ({ user, onLogout, onNavigate }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [bgColor, setBgColor] = useState('bg-[var(--accent-ocre)]');
    const wrapperRef = useRef<HTMLDivElement>(null);
    const initial = user.username.charAt(0).toUpperCase();

    useEffect(() => {
        const colors = ['bg-[var(--accent-ocre)]', 'bg-[var(--accent-green)]', 'bg-[var(--accent-rust)]'];
        const hash = user.username.split('').reduce((acc, char) => char.charCodeAt(0) + ((acc << 5) - acc), 0);
        setBgColor(colors[Math.abs(hash) % colors.length]);
        
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [user.username, wrapperRef]);
    
    const handleNavigation = (page: Page) => {
        onNavigate(page);
        setIsOpen(false);
    }

    const handleLogout = () => {
        // Add a small delay to allow the click animation to play
        setTimeout(() => {
            onLogout();
            setIsOpen(false); 
        }, 300);
    }

    return (
        <div className="relative font-ui" ref={wrapperRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-10 h-10 rounded-full ${bgColor} text-white flex items-center justify-center font-bold text-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[var(--bg-color)] focus:ring-[var(--accent-ocre)]`}
            >
                {initial}
            </button>
            <div 
                 className={`
                    profile-dropdown
                    absolute top-full right-0 mt-3 w-60 rounded-lg z-20
                    transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                    ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}
                `}
            >
                <div className="p-4 border-b border-[var(--border-color)]">
                    <p className="font-bold truncate text-[#2a241c] dark:text-[#e8e0d5]">{user.username}</p>
                    <p className="text-sm text-[#2a241c]/70 dark:text-[#e8e0d5]/70 truncate">{user.email}</p>
                </div>
                <div className="py-2">
                    <button onClick={() => handleNavigation('saved')} className="profile-dropdown-item">Mi Biblioteca</button>
                    <button className="profile-dropdown-item">Preferencias</button>
                    <button onClick={() => handleNavigation('contact')} className="profile-dropdown-item">Contacto</button>
                    <button onClick={() => handleNavigation('about')} className="profile-dropdown-item">Sobre Nosotros</button>
                </div>
                <div className="p-2 border-t border-[var(--border-color)]">
                    <button onClick={handleLogout} className="profile-dropdown-item profile-dropdown-logout">Cerrar Sesión</button>
                </div>
            </div>
        </div>
    );
};

const Header: React.FC<{
  theme: 'light' | 'dark';
  setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
  onNavigate: (page: Page) => void;
  user: User | null;
  onLogout: () => void;
  onAuthOpen: (mode: 'login' | 'register') => void;
}> = ({ theme, setTheme, onNavigate, user, onLogout, onAuthOpen }) => {

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border-color)] bg-[var(--bg-color)]/80 px-5 py-3 backdrop-blur-sm sm:px-8">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between">
         <div 
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <LogoIcon className="h-6 w-6 text-[var(--text-primary)]" />
          <h2 className="font-ui text-lg font-bold tracking-tight">Proverbium AI</h2>
        </div>
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
            <nav className="hidden items-center gap-9 md:flex">
                <button onClick={() => onNavigate('home')} className="nav-link-animated font-ui text-sm font-medium hover:text-[var(--accent-ocre)]">Inicio</button>
                <button onClick={() => onNavigate('create')} className="nav-link-animated font-ui text-sm font-medium hover:text-[var(--accent-ocre)]">Crear</button>
            </nav>
            { user ? (
                 <UserProfile user={user} onLogout={onLogout} onNavigate={onNavigate} />
            ) : (
                <div className="flex items-center gap-2">
                    <button onClick={() => onAuthOpen('login')} className="btn flex h-10 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[var(--accent-ocre)]/10 px-4 text-sm font-bold leading-normal tracking-[0.015em] text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-ocre)]/20">
                        <span className="truncate font-ui">Iniciar Sesión</span>
                    </button>
                    <button onClick={() => onAuthOpen('register')} className="btn btn-register-pulse hidden h-10 min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white sm:flex">
                        <span className="truncate font-ui">Registrarse</span>
                    </button>
                </div>
            )}
            <button onClick={toggleTheme} className="flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-[var(--accent-ocre)]/10 text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-ocre)]/20">
               {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
            </button>
        </div>
      </div>
    </header>
  );
};

const Footer: React.FC = () => {
    return (
        <footer className="w-full border-t border-[var(--border-color)] px-5 py-6 sm:px-8">
            <div className="mx-auto flex max-w-screen-2xl items-center justify-center text-center">
                <p className="font-ui text-xs text-[var(--text-primary)]/70">© {new Date().getFullYear()} Proverbium AI. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [page, setPage] = useState<Page>('home');
  const [mode, setMode] = useState<ProverbMode>('intermediate');
  const [sharedProverb, setSharedProverb] = useState<ProverbResult | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [postLoginNavigateTo, setPostLoginNavigateTo] = useState<Page | null>(null);
  const [selectedPassion, setSelectedPassion] = useState('');

  useEffect(() => {
      const currentUser = getCurrentUser();
      setUser(currentUser);
  }, []);

  useEffect(() => {
    const handleHash = () => {
      try {
        if (window.location.hash.startsWith('#share?data=')) {
          const encodedData = window.location.hash.split('data=')[1];
          if (encodedData) {
            const decodedJson = atob(encodedData);
            const proverbData: ProverbResult = JSON.parse(decodedJson);
            if (proverbData.id && proverbData.proverb && proverbData.meaning && proverbData.imageUrl) {
              setSharedProverb(proverbData);
              setPage('share');
            } else {
              window.location.hash = '';
              setPage('home');
            }
          }
        }
      } catch (e) {
        console.error("Failed to parse share data from URL hash", e);
        window.location.hash = '';
        setPage('home');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    document.body.className = ''; // Reset classes
    
    if (theme === 'dark') {
      root.classList.add('dark');
      document.body.classList.add('theme-dark');
    } else {
      root.classList.remove('dark');
      document.body.classList.add('theme-light');
    }
  }, [theme]);
  
  const handleNavigation = (targetPage: Page) => {
    const protectedPages: Page[] = ['create', 'saved'];
    if (page === 'share' && targetPage !== 'share') {
      window.history.pushState("", document.title, window.location.pathname + window.location.search);
    }

    if (protectedPages.includes(targetPage) && !user) {
        setPostLoginNavigateTo(targetPage);
        setPage('passion');
    } else {
        setPage(targetPage);
    }
  };
  
  const handleAuthOpen = (initialState: 'login' | 'register') => {
      setPostLoginNavigateTo(page === 'home' || page === 'passion' || page === 'login' || page === 'register' ? 'create' : page);
      if (initialState === 'register') {
          setPage('passion');
      } else {
          setPage('login');
      }
  };
  
  const handlePassionSelect = (passion: string) => {
      setSelectedPassion(passion);
      setPage('register');
  };

  const handleLoginSuccess = (loggedInUser: User) => {
      setUser(loggedInUser);
      if (postLoginNavigateTo) {
          setPage(postLoginNavigateTo);
          setPostLoginNavigateTo(null);
      } else {
          setPage('create');
      }
  };
  
  const handleLogout = () => {
      logout();
      setUser(null);
      setPage('home');
  };

  const renderPage = () => {
    switch(page) {
      case 'home':
        return <HomePage onNavigateToCreate={() => handleNavigation('create')} onAuthOpen={handleAuthOpen} />;
      case 'passion':
        return <PassionPage onPassionSelect={handlePassionSelect} onNavigateToLogin={() => handleAuthOpen('login')} onLoginSuccess={handleLoginSuccess} />;
      case 'login':
        return <LoginPage onLoginSuccess={handleLoginSuccess} onNavigateToRegister={() => handleAuthOpen('register')} />;
      case 'register':
        return <RegisterPage passion={selectedPassion} onRegisterSuccess={handleLoginSuccess} onNavigateToLogin={() => setPage('login')} />;
      case 'create':
        if (user) return <CreationPage mode={mode} setMode={setMode} user={user} />;
        handleAuthOpen('login'); 
        return null;
      case 'saved':
        if (user) return <SavedProverbsPage setPage={handleNavigation} user={user} />;
        handleAuthOpen('login');
        return null;
      case 'share':
        return sharedProverb ? <SharePage proverb={sharedProverb} setPage={handleNavigation} /> : <HomePage onNavigateToCreate={() => handleNavigation('create')} onAuthOpen={handleAuthOpen} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigateToCreate={() => handleNavigation('create')} onAuthOpen={handleAuthOpen} />;
    }
  };

  return (
    <div className="bg-[var(--bg-color)] text-[var(--text-primary)] min-h-screen flex flex-col transition-colors duration-500">
      <Header theme={theme} setTheme={setTheme} onNavigate={handleNavigation} user={user} onLogout={handleLogout} onAuthOpen={handleAuthOpen} />
      <main className="flex-grow flex flex-col">
        {renderPage()}
      </main>
      {(page !== 'login' && page !== 'passion' && page !== 'register') && <Footer />}
    </div>
  );
};

export default App;