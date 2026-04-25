import React from 'react';
import Button from '../components/Button';
import { Compass } from 'lucide-react';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-lightgray relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-origami-pattern opacity-30 pointer-events-none"></div>

      <div className="relative z-10 bg-white p-8 md:p-12 rounded-2xl shadow-xl max-w-lg w-full border border-gray-100">
        <div className="w-24 h-24 bg-navy/5 text-navy rounded-full flex items-center justify-center mx-auto mb-6">
          <Compass size={48} strokeWidth={1.5} />
        </div>
        
        <h1 className="font-heading font-bold text-5xl md:text-6xl text-navy mb-2">404</h1>
        <h2 className="font-heading font-bold text-xl md:text-2xl text-gray-800 mb-4">Página não encontrada</h2>
        
        <p className="text-gray-600 mb-8 leading-relaxed">
          Parece que se perdeu no nosso mapa digital. A página que procura não existe ou foi movida para outro lugar.
        </p>
        
        <Button href="/" variant="primary" className="w-full sm:w-auto">
          Voltar ao Início
        </Button>
      </div>
    </div>
  );
};

export default NotFound;