import React from 'react';
import type { ProverbResult, Page } from '../types';
import { SparklesIcon } from './Icons';

interface SharePageProps {
  proverb: ProverbResult;
  setPage: (page: Page) => void;
}

const SharePage: React.FC<SharePageProps> = ({ proverb, setPage }) => {
  return (
    <div className="container mx-auto px-6 py-12 md:py-20 animate-fadeInUp">
      <div className="max-w-3xl mx-auto bg-[var(--bg-color)] p-8 rounded-lg shadow-2xl border border-[var(--border-color)]">
        <div className="w-full space-y-6">
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--accent-ocre)]">"{proverb.proverb}"</h1>
            <p className="text-lg">{proverb.meaning}</p>
          </div>
          <div className="relative group">
            <img 
              src={proverb.imageUrl} 
              alt={proverb.proverb}
              className="w-full rounded-md shadow-xl border-4 border-white dark:border-gray-800"
            />
          </div>
          <div className="text-center pt-6">
            <h2 className="text-2xl font-bold mb-4">¿Inspirado?</h2>
            <button
              onClick={() => setPage('create')}
              className="font-ui bg-[var(--accent-ocre)] text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-400 ease-in-out flex items-center gap-2 mx-auto"
            >
              <SparklesIcon className="w-5 h-5" />
              Crea tu propio refrán
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharePage;
