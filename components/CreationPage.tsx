import React, { useState, useCallback } from 'react';
import { generateProverbAndImage } from '../services/geminiService';
import { getSavedProverbs, saveProverb } from '../services/localStorageService';
import { saveProverb as saveProverbToFirestore } from '../services/firestoreService';
import type { ProverbResult, ProverbMode, User } from '../types';
import { FeatherPenIcon } from './Icons';

const CreationPage: React.FC<{ mode: ProverbMode, setMode: (mode: ProverbMode) => void; user: User }> = ({ mode, setMode, user }) => {
  const [userInput, setUserInput] = useState('');
  const [result, setResult] = useState<ProverbResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCurrentProverbSaved, setIsCurrentProverbSaved] = useState(false);
  const [shareText, setShareText] = useState('Compartir');
  
  const handleGenerate = useCallback(async (input: string) => {
    if (!input.trim()) {
      setError("Por favor, escribe una frase.");
      return;
    }
    setIsLoading(true);
    setResult(null);
    setError(null);
    setShareText('Compartir');
    try {
      const res = await generateProverbAndImage(input, mode);
      const savedProverbs = getSavedProverbs(user.id);
      setIsCurrentProverbSaved(savedProverbs.some(p => p.id === res.id));
      setResult(res);
    } catch (err) {
      console.error(err);
      setError("Hubo un error al generar el refrán. Por favor, inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  }, [mode, user.id]);

  const handleExample = () => {
    const examples = [
        "cuando callas algo escondes...",
        "tengo miedo de fallar",
        "el tiempo lo cura todo, dice Ana",
        "la venganza nunca es buena",
        "gracias"
    ];
    const randomExample = examples[Math.floor(Math.random() * examples.length)];
    setUserInput(randomExample);
    handleGenerate(randomExample);
  };
  
  const downloadImage = () => {
    if (result?.imageUrl) {
        const link = document.createElement('a');
        link.href = result.imageUrl;
        link.download = `proverbium_ai_${result.proverb.substring(0, 20)}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  };

  const handleSaveProverb = () => {
      if (result) {
          saveProverb(result, user.id); // Save to local storage
          saveProverbToFirestore(result, user.id); // Save to Firestore
          setIsCurrentProverbSaved(true);
      }
  };
  
  const handleShare = () => {
    if (result) {
        try {
            const jsonString = JSON.stringify(result);
            const encodedData = btoa(jsonString);
            const url = `${window.location.origin}${window.location.pathname}#share?data=${encodedData}`;
            
            navigator.clipboard.writeText(url).then(() => {
                setShareText('¡Enlace copiado!');
                setTimeout(() => setShareText('Compartir'), 2500);
            }, () => {
                setShareText('Error al copiar');
                setTimeout(() => setShareText('Compartir'), 2500);
            });
        } catch (e) {
            console.error("Error creating share link", e);
            setShareText('Error al crear');
            setTimeout(() => setShareText('Compartir'), 2500);
        }
    }
  };

  return (
    <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 animate-fadeInUp">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 xl:gap-12">
            <div className="lg:col-span-3 flex flex-col space-y-8">
                <div>
                    <h1 className="font-display text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-[var(--text-main)]">¿Qué te inquieta, inspira o duele hoy, {user.username}?</h1>
                </div>
                <div className="textarea-underline">
                    <textarea 
                        className="w-full resize-none border-0 border-b border-[var(--text-subtle)]/30 bg-transparent px-1 py-2 text-lg text-[var(--text-main)] placeholder-[var(--text-subtle)]/70 focus:border-b-primary/0 focus:ring-0 font-display" 
                        placeholder="Ej: cuando callas algo escondes…" 
                        rows={4}
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                    ></textarea>
                </div>
                <div>
                    <h2 className="text-lg font-medium text-[var(--text-main)] mb-4 font-display">Selecciona el tipo de refrán</h2>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {(['simple', 'intermediate', 'philosophical'] as ProverbMode[]).map((m) => (
                            <label key={m} className="proverb-type-label">
                                <input 
                                    className="sr-only" 
                                    name="refran-type" 
                                    type="radio" 
                                    value={m}
                                    checked={mode === m}
                                    onChange={() => setMode(m)}
                                />
                                <h3 className="font-bold text-[var(--text-main)] capitalize font-display">{m === 'intermediate' ? 'Intermedio' : m}</h3>
                                <p className="text-sm text-[var(--text-subtle)] mt-1 font-body">
                                    {m === 'simple' && 'Claro y directo, sabiduría cotidiana.'}
                                    {m === 'intermediate' && 'Equilibrio entre poesía y sabiduría.'}
                                    {m === 'philosophical' && 'Profundo, complejo y metafórico.'}
                                </p>
                            </label>
                        ))}
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                    <button 
                        onClick={() => handleGenerate(userInput)}
                        disabled={isLoading}
                        className="btn-generate-proverb w-full sm:w-auto flex-shrink-0 order-2 sm:order-1"
                    >
                         {isLoading ? (
                            <span className="loading-text-animation">Creando sabiduría…</span>
                        ) : (
                            'Generar refrán'
                        )}
                    </button>
                    <button 
                        onClick={handleExample}
                        disabled={isLoading}
                        className="font-ui order-1 sm:order-2 text-[var(--text-subtle)] hover:text-[var(--accent-ocre)] transition-colors duration-300 disabled:text-gray-400"
                    >
                        Usar un ejemplo
                    </button>
                </div>
            </div>
            
            <div className="lg:col-span-2 flex flex-col justify-center items-center p-6 bg-black/5 dark:bg-white/5 rounded-xl border border-black/10 dark:border-white/10 min-h-[400px] lg:min-h-0">
                {isLoading && (
                    <div className="text-center text-[var(--text-subtle)] space-y-4">
                        <FeatherPenIcon className="w-12 h-12 text-[var(--accent-ocre)] animate-spin mx-auto" />
                        <p className="mt-4 text-lg font-display">Forjando sabiduría...</p>
                    </div>
                )}

                {error && <p className="text-center text-[var(--accent-rust)]">{error}</p>}

                {!isLoading && !result && !error && (
                    <div className="text-center text-[var(--text-subtle)] space-y-4">
                        <span className="material-symbols-outlined text-6xl">auto_awesome</span>
                        <h2 className="text-2xl font-semibold font-display">El Refrán Revelado</h2>
                        <p className="font-body">Tu sabiduría generada aparecerá aquí.</p>
                    </div>
                )}
                
                {result && !isLoading && (
                    <div className="w-full flex flex-col items-center space-y-6 animate-fadeIn">
                        <div className="relative group w-full">
                             <div className="relative p-1 bg-[var(--bg-color)] rounded-md shadow-lg">
                                <img alt={result.proverb} className="w-full h-auto object-cover rounded aspect-[4/3] transition-all duration-500 ease-in-out" src={result.imageUrl}/>
                            </div>
                            <button onClick={downloadImage} className="absolute top-4 right-4 bg-[var(--bg-color)]/80 backdrop-blur-sm p-2 rounded-full text-[var(--text-main)] hover:bg-[var(--accent-ocre)] hover:text-white transition-all duration-300 transform scale-0 group-hover:scale-100 ease-in-out">
                                <span className="material-symbols-outlined">download</span>
                            </button>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl italic text-[var(--text-main)] font-display">"{result.proverb}"</p>
                            <p className="mt-4 text-[var(--text-subtle)] font-body">{result.meaning}</p>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 pt-4 font-ui">
                            <button onClick={handleSaveProverb} disabled={isCurrentProverbSaved} className="text-sm font-medium text-[var(--text-subtle)] hover:text-[var(--accent-ocre)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:text-[var(--text-subtle)]">{isCurrentProverbSaved ? 'Guardado' : 'Guardar en mi biblioteca'}</button>
                            <button onClick={handleShare} className="text-sm font-medium text-[var(--text-subtle)] hover:text-[var(--accent-ocre)] transition-colors">{shareText}</button>
                            <button onClick={() => handleGenerate(userInput)} className="text-sm font-medium text-[var(--text-subtle)] hover:text-[var(--accent-ocre)] transition-colors">Generar otra versión</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    </main>
  );
};

export default CreationPage;