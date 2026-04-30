export const ServicesSection = () => {
  return (
    <section className="w-full py-24 px-4 md:px-8 bg-black">
      <div className="max-w-5xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-4 text-center items-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Nos expertises</h2>
          <p className="text-zinc-400 max-w-2xl text-lg">
            De la conception visuelle à l&apos;optimisation des moteurs de recherche, 
            nous couvrons chaque aspect de votre refonte.
          </p>
        </div>
        {/* Placeholder for Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-80 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center p-8 text-center">
              <span className="text-zinc-500">Service {i}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};