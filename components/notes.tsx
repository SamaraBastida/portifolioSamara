'use client';

import { Content } from 'next/font/google';

export default function Notes() {
  const notes = [
    {
      id: 1,
      title: 'Primeira aula',
      category: 'Introdução',
      date: '2025-08-22',
      preview:
        'Primeira aula da matéria de Eletiva, ementa e datas de entrega.',
      content:
        'Primeiro encontro  dia 22/08: Para o primeiro encontro o professor Alex de maneira interativa com a turma levantou questionamentos sobre como será o desenvolvimento da matéria no decorrer do semestre, com isso foi decidido os métodos de avaliação, sendo eles: 1 portfólio contendo anotações de todas as aulas e atividades desenvolvidas; 1 projeto em trio com tema ainda a definir pelo professor atividades durante o projeto depois disso foi levantado a proposta de ganhar 0,5 ponto na média pela frequência na aula e mais 0,5 ponto por ter participado da primeira aula as aulas teóricas serão divididas em 4 módulos Primeiro módulo: entender os tipos, fundamentos, fluxo de controle, estruturas de dados, integração com banco de dados Segundo módulo: fundamentos de concorrência, paralelismo Terceiro módulo: aprendizado de um framework para auxiliar na programação de concorrência, sincronização e tratamento de erros Quarto módulo: exemplos e aplicações práticas. O professor também avisou que teremos exercícios durante o semestre. Realizamos uma votação sobre a quantidade de exercícios e ficou definido 10 por semana',
    },
    {
      id: 2,
      title: 'TypeScript Avançado',
      category: 'Backend',
      date: '2024-01-20',
      preview: 'Generics, tipos avançados e padrões de design em TypeScript.',
      content:
        'TypeScript adiciona tipagem estática ao JavaScript. Aprenda sobre generics, tipos condicionais, mapeamento de tipos e como usar TypeScript em projetos reais.',
    },
    {
      id: 3,
      title: 'Next.js 15 - App Router',
      category: 'Fullstack',
      date: '2024-02-01',
      preview: 'Migrando para o novo App Router e Server Components.',
      content:
        'O App Router do Next.js 15 introduz Server Components, uma nova forma de estruturar aplicações. Aprenda como usar server actions, streaming e cache.',
    },

    {
      id: 4,
      title: 'Banco de Dados SQL',
      category: 'Backend',
      date: '2024-02-10',
      preview: 'Queries otimizadas e normalização de dados.',
      content:
        'Fundamentos de SQL, ACID, índices, joins e otimização de queries para melhor performance em aplicações.',
    },
  ];

  return (
    <section className="min-h-screen py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Anotações das Aulas
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Resumos dos encontros que aconteceram durante o semestre
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {notes.map(note => (
            <div
              key={note.id}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                  {note.category}
                </span>
                <span className="text-xs text-muted-foreground">
                  {note.date}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {note.title}
              </h3>
              <p className="text-muted-foreground mb-4">{note.preview}</p>
              <p className="text-sm text-foreground/70 mb-4">{note.content}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
