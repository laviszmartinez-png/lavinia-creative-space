const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-card/50">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-5xl md:text-7xl font-black uppercase mb-12 text-center tracking-tighter">
          Sobre <span className="text-gradient-cyber">Mim</span>
        </h2>

        <div className="space-y-8 text-lg leading-relaxed">
          <p className="text-foreground/90">
            Sou designer visual especializada em pôsteres retrô que combinam estética vintage
            com sensibilidades modernas. Meu trabalho se inspira em técnicas clássicas de serigrafia,
            texturas de meio-tom e no design gráfico arrojado da era de ouro do cinema.
          </p>

          <p className="text-foreground/90">
            Cada peça é criada para evocar nostalgia enquanto mantém relevância contemporânea,
            mesclando texturas analógicas ásperas com execução digital precisa. Acredito no poder
            da narrativa visual através de tipografia marcante, composições dramáticas e paletas
            de cores cuidadosamente selecionadas.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            <div className="text-center">
              <div className="text-4xl font-black text-primary mb-2">50+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Projetos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-secondary mb-2">8</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Anos</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-accent mb-2">30+</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Clientes</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black text-primary mb-2">∞</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Criatividade</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;