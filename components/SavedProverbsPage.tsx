import React, { useState, useEffect } from 'react';
import { getSavedProverbs, deleteProverb } from '../services/localStorageService';
import { getProverbs as getProverbsFromFirestore, deleteProverb as deleteProverbFromFirestore } from '../services/firestoreService';
import type { ProverbResult, Page, User } from '../types';
import { TrashIcon } from './Icons';

const SavedProverbCard: React.FC<{
  proverb: ProverbResult;
  onDelete: (id: string) => void;
}> = ({ proverb, onDelete }) => {
  return (
    <div className="bg-[var(--bg-color)] rounded-lg shadow-lg border border-[var(--border-color)] overflow-hidden group relative animate-fadeInUp">
      <img src={proverb.imageUrl} alt={proverb.proverb} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="font-bold text-xl mb-2 text-[var(--accent-ocre)]">{proverb.proverb}</h3>
        <p className="text-sm text-[var(--text-primary)]/80">{proverb.meaning}</p>
      </div>
      <button
        onClick={() => onDelete(proverb.id)}
        className="absolute top-4 right-4 bg-black/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[var(--accent-rust)]"
        aria-label="Eliminar refrán"
      >
        <TrashIcon className="w-5 h-5" />
      </button>
    </div>
  );
};

const SavedProverbsPage: React.FC<{ setPage: (page: Page) => void; user: User }> = ({ setPage, user }) => {
  const [allProverbs, setAllProverbs] = useState<ProverbResult[]>([]);
  const [filteredProverbs, setFilteredProverbs] = useState<ProverbResult[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchProverbs = async () => {
      const localProverbs = getSavedProverbs(user.id);
      const firestoreProverbs = await getProverbsFromFirestore(user.id);

      const proverbMap = new Map<string, ProverbResult>();

      // Firestore proverbs take precedence
      firestoreProverbs.forEach(p => proverbMap.set(p.id, p));

      // Add local proverbs only if they're not already there from firestore
      localProverbs.forEach(p => {
        if (!proverbMap.has(p.id)) {
          proverbMap.set(p.id, p);
        }
      });

      const combinedProverbs = Array.from(proverbMap.values());
      setAllProverbs(combinedProverbs);
    };

    if (user?.id) {
      fetchProverbs();
    }
  }, [user.id]);

  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const results = allProverbs.filter(p =>
      p.proverb.toLowerCase().includes(lowercasedQuery) ||
      p.meaning.toLowerCase().includes(lowercasedQuery)
    );
    setFilteredProverbs(results);
  }, [searchQuery, allProverbs]);

  const handleDelete = (id: string) => {
    // Delete from both sources
    deleteProverb(id, user.id); // local storage
    deleteProverbFromFirestore(id, user.id); // firestore
    setAllProverbs(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="container mx-auto px-6 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold">La Biblioteca de {user.username}</h1>
        <p className="text-lg text-[var(--text-primary)]/70 mt-2">Tu colección personal de sabiduría.</p>
      </div>

      {allProverbs.length > 0 && (
        <div className="max-w-xl mx-auto mb-12 relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-primary)]/40 pointer-events-none">
              search
            </span>
            <input
              type="text"
              placeholder="Buscar en mi biblioteca..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-12 pr-4 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] focus:ring-2 focus:ring-[var(--accent-ocre)] focus:border-[var(--accent-ocre)] transition-shadow duration-300 font-ui shadow-sm"
              aria-label="Buscar en proverbios guardados"
            />
        </div>
      )}

      {filteredProverbs.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProverbs.map(proverb => (
            <SavedProverbCard key={proverb.id} proverb={proverb} onDelete={handleDelete} />
          ))}
        </div>
      ) : allProverbs.length > 0 ? (
        <div className="text-center py-16">
          <h2 className="text-2xl font-bold">No se encontraron resultados</h2>
          <p className="text-[var(--text-primary)]/70 mt-2">Intenta con otras palabras clave.</p>
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed border-[var(--border-color)] rounded-lg">
          <h2 className="text-2xl font-bold">Tu biblioteca está vacía.</h2>
          <p className="text-[var(--text-primary)]/70 mt-2 mb-6">Aún no has guardado ninguna creación. ¡Es hora de empezar!</p>
          <button
            onClick={() => setPage('create')}
            className="font-ui bg-[var(--accent-ocre)] text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-400 ease-in-out"
          >
            Crear mi primer refrán
          </button>
        </div>
      )}
    </div>
  );
};

export default SavedProverbsPage;