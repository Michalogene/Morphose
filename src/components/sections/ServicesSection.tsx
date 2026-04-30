"use client";

import { motion } from "framer-motion";
import { Sparkles, Zap, Search } from "lucide-react";

export const ServicesSection = () => {
  const benefits = [
    {
      icon: <Sparkles className="w-8 h-8 text-yellow-500" />,
      title: "Design Premium & UX",
      desc: "Une esthétique haut de gamme, sur-mesure, qui capte l'attention et inspire une confiance absolue."
    },
    {
      icon: <Zap className="w-8 h-8 text-cyan-400" />,
      title: "Excellence Technique",
      desc: "Un code propre, ultra-rapide et sécurisé (React/Next.js). Des performances inégalées qui font la différence."
    },
    {
      icon: <Search className="w-8 h-8 text-emerald-400" />,
      title: "SEO Dominant",
      desc: "Une architecture pensée à 100% pour plaire à l'algorithme de Google et propulser votre trafic organique durablement."
    }
  ];

  return (
    <section className="w-full py-32 px-4 md:px-8 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-yellow-500/5 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
      
      <div className="max-w-6xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="flex flex-col gap-6 items-start">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white max-w-2xl">
            Une refonte totale, sans aucun compromis.
          </h2>
          <p className="text-zinc-400 max-w-2xl text-lg md:text-xl">
            Nous ne faisons pas de simples &quot;mises à jour&quot;. Nous repensons votre présence en ligne de A à Z pour l&apos;aligner sur l&apos;excellence de vos services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-8 rounded-3xl bg-zinc-900 border border-zinc-800 flex flex-col gap-6 group hover:border-zinc-700 transition-colors"
            >
              <div className="p-4 bg-black rounded-2xl w-fit group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};