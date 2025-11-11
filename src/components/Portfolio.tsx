import posterStarWars from "@/assets/poster-star-wars.png";
import posterPsycho from "@/assets/poster-psycho.png";
import posterJoker from "@/assets/poster-joker.png";
import posterTokyo from "@/assets/poster-tokyo.png";
import posterBladeRunner from "@/assets/poster-blade-runner.png";

const portfolioItems = [
  {
    id: 1,
    title: "Star Wars",
    category: "Pôster de Filme",
    image: posterStarWars,
    description: "Design retrô com textura halftone"
  },
  {
    id: 2,
    title: "American Psycho",
    category: "Pôster de Filme",
    image: posterPsycho,
    description: "Estética de thriller psicológico sombrio"
  },
  {
    id: 3,
    title: "Joker",
    category: "Estudo de Personagem",
    image: posterJoker,
    description: "Design monocromático de alto contraste"
  },
  {
    id: 4,
    title: "Tokyo Japan",
    category: "Pôster de Viagem",
    image: posterTokyo,
    description: "Estilo colagem retrô vibrante"
  },
  {
    id: 5,
    title: "Blade Runner",
    category: "Pôster de Filme",
    image: posterBladeRunner,
    description: "Estética cyberpunk glitch"
  }
];

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-5xl md:text-7xl font-black uppercase mb-4 text-center tracking-tighter">
          Trabalhos <span className="text-gradient-retro">Selecionados</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          Uma coleção de designs de pôsteres retrô com estética analógica
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden bg-card border border-border transition-all hover:scale-[1.02] hover:shadow-2xl cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-primary text-sm font-bold uppercase tracking-wider mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-2xl font-black uppercase mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;