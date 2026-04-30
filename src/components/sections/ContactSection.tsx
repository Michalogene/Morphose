export const ContactSection = () => {
  return (
    <section className="w-full py-24 px-4 md:px-8 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center gap-8">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Prêt pour votre métamorphose ?</h2>
        <p className="text-zinc-400 text-lg">
          Discutons de votre projet et voyons comment nous pouvons élever votre marque.
        </p>
        <button className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-colors mt-4">
          Nous contacter
        </button>
      </div>
    </section>
  );
};