"use client";

import { motion } from "framer-motion";
import { AlertCircle, Clock, TrendingDown } from "lucide-react";

export const AboutSection = () => {
  const painPoints = [
    {
      icon: <AlertCircle className="w-8 h-8 text-rose-400" />,
      title: "Design Daté",
      desc: "Une perte de crédibilité instantanée dès les premières secondes."
    },
    {
      icon: <Clock className="w-8 h-8 text-orange-400" />,
      title: "Performances Médiocres",
      desc: "Un temps de chargement lent qui fait fuir vos visiteurs avant même qu'ils ne lisent votre offre."
    },
    {
      icon: <TrendingDown className="w-8 h-8 text-zinc-500" />,
      title: "Trous noirs SEO",
      desc: "Un mauvais référencement naturel qui laisse toute la place à vos concurrents sur Google."
    }
  ];

  return (
    <section className="w-full py-32 px-4 md:px-8 bg-black relative">
      <div className="max-w-6xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="flex flex-col gap-6 text-center items-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Votre site actuel vous coûte des clients chaque jour.
          </h2>
          <p className="text-zinc-400 max-w-3xl text-lg md:text-xl">
            Dans un monde ultra-compétitif, un site web moyen n&apos;est plus suffisant. Il est le reflet direct de votre expertise. Si votre vitrine digitale n&apos;est pas à la hauteur, vos prospects vont chez vos concurrents.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {painPoints.map((point, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-8 rounded-3xl bg-zinc-900/30 border border-zinc-800/50 backdrop-blur-sm flex flex-col gap-4 hover:bg-zinc-900/50 transition-colors"
            >
              <div className="p-3 bg-zinc-900 rounded-2xl w-fit">
                {point.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{point.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};