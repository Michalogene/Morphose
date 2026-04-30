export const AboutSection = () => {
  return (
    <section className="w-full py-24 px-4 md:px-8 bg-zinc-950">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Notre approche</h2>
          <p className="text-zinc-400 max-w-2xl text-lg">
            Nous ne créons pas de simples sites web. Nous concevons des expériences digitales 
            sur mesure conçues pour convertir, impressionner et dominer votre secteur.
          </p>
        </div>
        {/* Placeholder for About content (e.g. grid of values) */}
        <div className="h-64 w-full rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center">
          <span className="text-zinc-500">Contenu About (à venir par le designer)</span>
        </div>
      </div>
    </section>
  );
};