'use client';

import type { Dispatch, SetStateAction } from 'react';

interface HeroProps {
  setActiveSection: Dispatch<SetStateAction<string>>;
}

export default function Hero({ setActiveSection }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-secondary/10 px-4 py-20">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 right-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-primary font-semibold text-lg">
              Bem-vindo ao meu portfólio
            </p>
            <h1 className="text-5xl md:text-6xl font-bold text-balance">
              Samara Venancio{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Matéria de Eletiva
              </span>
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            Um espaço criado para compartilhar minhas anotações de aulas de
            eletiva, soluções de exercícios e um pouco sobre minha jornada no
            mundo da tecnologia.
          </p>
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => setActiveSection('notes')}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Ver Anotações
            </button>
            <button
              onClick={() => setActiveSection('about')}
              className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
            >
              Sobre Mim
            </button>
          </div>
        </div>

        {/* Imagem com efeito */}
        <div className="relative h-96 md:h-full flex items-center justify-center">
          <div className="relative w-80 h-80 group">
            {/* Elemento atravessando - linha roxa animada */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 animate-pulse transform -skew-y-12 group-hover:skew-y-0 transition-transform duration-500"></div>

            {/* Imagem circular */}
            <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-primary/50 shadow-2xl">
              <img
                src="/professional-portrait.png"
                alt="Foto de perfil"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Borda com efeito */}
            <div
              className="absolute inset-0 rounded-full border border-accent/30 animate-spin"
              style={{ animationDuration: '8s' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
