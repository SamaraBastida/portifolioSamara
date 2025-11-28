'use client';

export default function About() {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    { category: 'Backend', items: ['Node.js', 'Python', 'SQL'] },
    { category: 'Ferramentas', items: ['Git', 'Docker', 'VS Code', 'Figma'] },
  ];

  return (
    <section className="min-h-screen py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Sobre Mim
            </span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              TADS
            </div>
            <p className="text-muted-foreground">
              Cursando o quinto 5° período da faculdade
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              Eletiva
            </div>
            <p className="text-muted-foreground">Professor Alex</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              GOLANG
            </div>
            <p className="text-muted-foreground">
              Tecnologia utilizada em aula
            </p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 mb-12">
          <h3 className="text-2xl font-bold mb-4">Minha História</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Sou estudante do curso de Análise e Desenvolvimento de Sistemas no
            IFMS de Três Lagoas, tenho um grande interesse na área de tecnologia
            com foco na parte de Análise e Engenharia de Software. Minha jornada
            começou com o curso técnico em informática e se estendeu até a
            faculdade, que no momento estou cursando o último período e este
            portfolio está sendo desenvolvido como forma de avaliação para a
            matéria de Eletiva
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Através de aulas, exercícios e projetos práticos, estou
            desenvolvendo habilidades em Analise e Desenvolvimento de Sistemas.
          </p>
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-bold">Habilidades</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {skills.map(skillGroup => (
              <div key={skillGroup.category} className="space-y-4">
                <h4 className="font-bold text-lg text-primary">
                  {skillGroup.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
