const Contact = () => {
  return (
    <section className="py-20 px-4 border-t border-border">
      <div className="container mx-auto max-w-2xl text-center">
        <h2 className="text-5xl md:text-7xl font-black uppercase mb-6 tracking-tighter">
          Vamos <span className="text-gradient-retro">Trabalhar</span>
        </h2>
        
        <p className="text-lg text-muted-foreground mb-12">
          Disponível para projetos freelance, colaborações e trabalhos sob encomenda.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a 
            href="mailto:lavinia@example.com" 
            className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider hover:shadow-lg hover:scale-105 transition-all"
          >
            Entre em Contato
          </a>
        </div>

        <div className="flex gap-6 justify-center text-muted-foreground">
          <a href="https://www.instagram.com/lavipng/" className="hover:text-primary transition-colors uppercase text-sm font-bold tracking-wider">
            Instagram
          </a>
          <a href="#" className="hover:text-secondary transition-colors uppercase text-sm font-bold tracking-wider">
            Behance
          </a>
          <a href="#" className="hover:text-accent transition-colors uppercase text-sm font-bold tracking-wider">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
