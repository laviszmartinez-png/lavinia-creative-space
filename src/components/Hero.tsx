const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-retro-red/10" />
      
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <h1 className="text-7xl md:text-9xl font-black uppercase mb-6 tracking-tighter">
          <span className="block text-gradient-retro">Lavinia</span>
          <span className="block text-foreground">Martinez</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto font-medium">
          Designer Visual & Artista de Pôsteres
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center items-center">
          <a 
            href="#portfolio" 
            className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:shadow-lg hover:scale-105 transition-all"
          >
            Ver Trabalhos
          </a>
          <a 
            href="#about" 
            className="px-8 py-4 border-2 border-foreground text-foreground font-bold uppercase tracking-wider hover:bg-foreground hover:text-background transition-all"
          >
            Sobre Mim
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;