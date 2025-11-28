"use client";

export default function Exercises() {
  const exercises = [
    {
      id: 1,
      title: "Construir Componente de Formulário",
      difficulty: "Iniciante",
      status: "Concluído",
      description:
        "Criar um formulário React com validação e tratamento de erros.",
      solution: `const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema)
});

return (
  <form onSubmit={handleSubmit(onSubmit)}>
    <input {...register("email")} />
    {errors.email && <span>{errors.email.message}</span>}
  </form>
);`,
    },
    {
      id: 2,
      title: "API REST com Node.js",
      difficulty: "Intermediário",
      status: "Concluído",
      description: "Desenvolver uma API completa com autenticação JWT.",
      solution: `app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
});

app.use(authenticateToken);`,
    },
    {
      id: 3,
      title: "Otimizar Performance",
      difficulty: "Avançado",
      status: "Em Progresso",
      description: "Melhorar score do Lighthouse e Core Web Vitals.",
      solution: `export default dynamic(() => import('./Heavy'), {
  loading: () => <Skeleton />,
  ssr: false
});

<Image 
  src={img || "/placeholder.svg"} 
  alt="desc"
  width={800}
  height={600}
  priority={false}
/>`,
    },
    {
      id: 4,
      title: "Dashboard Interativo",
      difficulty: "Intermediário",
      status: "Concluído",
      description: "Criar dashboard com gráficos e dados em tempo real.",
      solution: `useEffect(() => {
  const socket = io(process.env.NEXT_PUBLIC_WS_URL);
  socket.on('data-update', (newData) => {
    setChartData(newData);
  });
  return () => socket.disconnect();
}, []);`,
    },
  ];

  const difficultyColor = {
    Iniciante: "bg-green-500/10 text-green-600",
    Intermediário: "bg-yellow-500/10 text-yellow-600",
    Avançado: "bg-red-500/10 text-red-600",
  };

  const statusColor = {
    Concluído: "bg-primary/10 text-primary",
    "Em Progresso": "bg-accent/10 text-accent",
  };

  return (
    <section className="min-h-screen py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-4 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Resolução de Exercícios
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Desafios e problemas que resolvi durante meus estudos
          </p>
        </div>

        <div className="space-y-4">
          {exercises.map((exercise) => (
            <div
              key={exercise.id}
              className="group bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold">{exercise.title}</h3>
                </div>
                <div className="flex gap-2">
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      difficultyColor[
                        exercise.difficulty as keyof typeof difficultyColor
                      ]
                    }`}
                  >
                    {exercise.difficulty}
                  </span>
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      statusColor[exercise.status as keyof typeof statusColor]
                    }`}
                  >
                    {exercise.status}
                  </span>
                </div>
              </div>
              <p className="text-muted-foreground mb-3">
                {exercise.description}
              </p>
              <div className="bg-secondary/40 border border-primary/20 rounded-lg p-4 overflow-x-auto">
                <pre className="text-sm text-foreground/80 font-mono leading-relaxed whitespace-pre-wrap">
                  <code>{exercise.solution}</code>
                </pre>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
