'use client';

import { useState } from 'react';

export default function Notes() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const notes = [
    {
      id: 4,
      title: 'Introdução a Golang – Primeiras Aulas',
      category: 'Backend',
      date: '2025-08-22',
      preview:
        'Resumo completo da primeira aula e definição das regras do semestre.',
      content: `
Primeira aula – 22/08/2025

 Para o primeiro encontro o professor Alex de maneira interativa com a turma levantou questionamentos sobre como será o desenvolvimento da matéria no decorrer do semestre, com isso foi decidido os métodos de avaliação, sendo eles:

1 portfólio contendo anotações de todas as aulas e atividades desenvolvidas
1 projeto em trio com tema ainda a definir pelo professor
atividades durante o projeto

depois disso foi levantado a proposta de ganhar 0,5 ponto na média pela frequência na aula e mais 0,5 ponto por ter participado da primeira aula

as aulas teóricas serão divididas em 4 módulos
Primeiro módulo: entender os tipos, fundamentos, fluxo de controle, estruturas de dados, integração com banco de dados
Segundo módulo: fundamentos de concorrência, paralelismo
Terceiro módulo: aprendizado de um framework para auxiliar na programação de concorrência, sincronização e tratamento de erros
Quarto módulo: exemplos e aplicações práticas

O professor também avisou que teremos exercícios durante o semestre. Realizamos uma votação sobre a quantidade de exercícios e ficou definido 10 por semana

`,
    },

    {
      id: 5,
      title: 'Lista de atividades',
      category: 'Backend',
      date: '2025-08-22',
      preview: 'Lista de atividades e explicação dos módulos da matéria',
      content: `
    Aula – 29/08/2025
introdução a linguagem Go

1- soma de dois números
2- divisão de números inteiros
3- algoritmo que recebe um inteiro e imprime seu sucessor ou antecessor
4- verificar se o número é par, ímpar, positivos ou negativo
5- verificar se o número qualquer é primo ou não
6- algoritmo que faça a ordenação de uma sequência numérica (loop)
7- algoritmo que faça a ordenação de caracteres em ordem ascendente (loop)
8- implemente uma árvore de decisão binária
9- faça um algoritmo que imprime o valor e o endereço de uma variável
10- algoritmo que resolva a brincadeira  da torre de Hanoi de três discos
11- faça um algoritmo que mostre o faça um algoritmo dia da semana de uma data
12- faça um algoritmo que retorne um valor booleano e a igualdade entre dois números
13- faça um algoritmo que retorne a moda de uma sequência numérica
14- faça um algoritmo que verifique se uma sequência numérica forma um palíndromo
15- faça um algoritmo que calcule a área de um retângulo
16- faça um algoritmo que calcule conversão entre unidades
17- um algoritmo que simule o jogo de adivinhação
18- se eu tenho 3 valores inteiros sem sinal de 8 bits, combinados me permitem construir um pixel de uma imagem
Se eu tiver três matrizes de inteiros sem sinal de 8 bits eu posso combinar e formar uma imagem na tela.
que recebe três matrizes de inteiros sem sinal de 8 bits, grave em um arquivo jpg de imagem o resultado
19- que conte a quantidade de vogais e consoantes em uma lista
20- algoritmo que conte a quantidade de palavras em um texto
21- calcule fatorial de um número n qualquer
22- que imprime hello world
23- cálculo de IMC
24- calcule MMC
25- calcule a média entre dois ou mais números

`,
    },

    {
      id: 6,
      title: 'Características do Golang',
      category: 'Backend',
      date: '2025-09-05',
      preview:
        'Principais vantagens da linguagem, segurança, tipagem e documentação.',
      content: `
Características principais da linguagem Go:

- Compilada: tem foco em alto desempenho.
- Segurança: por ser compilada, detecta certos erros antes da execução, assim ajudando na prevenção de erros 
- Concorrência: suporte nativo a processos concorrentes.
- Tipagem forte: evita confusões entre tipos.
- Excelente para backend, microsserviços e aplicações em nuvem.
- Documentação simples: https://go.dev/doc
- Exemplos práticos: https://gobyexample.com

Discussão em grupo:
O professor levantou temas para os grupos pesquisarem e discutir com os outros grupos
Foi levantado qual a linguagem de programação favorita do grupo e comparar com a linguagem Go, seguindo as características que foram levantadas na aula

`,
    },

    {
      id: 7,
      title: 'Semana da Administração',
      category: 'Backend',
      date: '2025-09-19',
      preview: 'Aula dispensada',
      content: `
Professor liberou a turma para participar da semana da administração

`,
    },

    {
      id: 8,
      title: 'Apresentação do portfolio parcial',
      category: 'Backend',
      date: '2025-09-26',
      preview: 'Apresentação parcial',
      content: `
O professor solicitou uma apresentação parcial do portfólio

Todos os alunos da turma foram apresentar o que já tinham feito no decorrer das semanas até aquele dia para o professor
`,
    },
    {
      id: 9,
      title: 'Aula dispensada',
      category: 'Backend',
      date: '2025-10-03',
      preview: 'Aula dispensada',
      content: `
Professor liberou a turma pois iria participar de um evento da faculdade

`,
    },
    {
      id: 10,
      title: 'Aula exercícios',
      category: 'Backend',
      date: '2025-10-10',
      preview: 'Aula para resolução dos exercícios',
      content: `
O professor deixou os alunos resolvendo os exercícios da lista e consultando o site https://gobyexample.com  


`,
    },
    {
      id: 11,
      title: 'Exercício imagem',
      category: 'Backend',
      date: '2025-10-17',
      preview: 'Aula para resolução dos exercícios',
      content: `
O professor propôs um exercício que deveríamos criar através do bloco de notas uma imagem do tipo ppm. Depois desenvolver um código que conseguisse ler cada linha da imagem

package main

import (
	"bufio"
	"fmt"
	"os"
)

func main() {
	img, _ := os.Open("image.ppm")

	reader := bufio.NewReader(img)

	var formato string
	var linhas, colunas, maxVal int

	fmt.Fscan(reader, &formato)
	fmt.Fscan(reader, &linhas, &colunas)
	fmt.Fscan(reader, &maxVal)

	fmt.Printf("Formato: %s\n", formato)
	fmt.Printf("Dimensões: %dx%d\n", linhas, colunas)
	fmt.Printf("Valor máximo: %d\n", maxVal)
	fmt.Printf("Pixels:\n")

	var r, g, b int

	for i := 0; i < linhas; i++ {
		for j := 0; j < colunas; j++ {
			fmt.Fscan(reader, &r, &g, &b)
			_ = r
			_ = g
			_ = b
			fmt.Printf("%d %d %d\n", r, g, b)
		}
	}
}

`,
    },
    {
      id: 12,
      title: 'Aula exercícios',
      category: 'Backend',
      date: '2025-10-24',
      preview: 'Aula para revisão dos exercícios',
      content: `
Revisamos juntamente com o professor alguns atributos e funções do site gobyexample novamente. Dentre eles ficou como “tarefa” descobir a diferença entre defer e panic
`,
    },
    {
      id: 12,
      title: 'Abertura da semana de conciência negra',
      category: 'Backend',
      date: '2025-11-07',
      preview: 'Roda de conversa',
      content: `
Nesta aula a turma foi encaminhada para o audiorio para assistirmos a abertura do evento da semana de conciência negra, teve apresentação de um artista e a roda de conversa com os professores do NEABI
`,
    },

    {
      id: 12,
      title: 'Colação de Grau no IFMS',
      category: 'Backend',
      date: '2025-11-14',
      preview: 'Colação de grau - faculdade',
      content: `
Nesta aula a turma foi dispensada pois o professor compôs a banca para a colação de grau dos alunos que estavam se formando.
`,
    },
  ];

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="min-h-screen py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
              Anotações das Aulas
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Resumos e insights dos tópicos que estou estudando
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {notes.map(note => (
            <div
              key={note.id}
              className={`group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 cursor-pointer ${
                expandedId === note.id
                  ? 'md:col-span-2 md:row-span-2'
                  : 'hover:shadow-lg'
              }`}
              onClick={() => toggleExpand(note.id)}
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
              {expandedId === note.id && (
                <p className="text-sm text-foreground/70 mb-4 animate-in fade-in duration-300 whitespace-pre-line">
                  {note.content}
                </p>
              )}
              <button
                className="text-primary font-semibold hover:text-accent transition-colors flex items-center gap-2"
                onClick={e => {
                  e.stopPropagation();
                  toggleExpand(note.id);
                }}
              >
                {expandedId === note.id ? 'Ler menos ↑' : 'Ler mais →'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
