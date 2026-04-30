"use client";

import { motion } from "framer-motion";

export const ProcessSection = () => {
  const steps = [
    {
      num: "01",
      title: "Audit & Stratégie",
      desc: "Analyse de l'existant, identification des failles SEO et des points de friction UX."
    },
    {
      num: "02",
      title: "Direction Artistique",
      desc: "Création d'une identité visuelle premium, moderne et parfaitement alignée avec votre ADN."
    },
    {
      num: "03",
      title: "Développement sur-mesure",
      desc: "Intégration pixel-perfect avec les dernières technologies web pour des performances extrêmes."
    },
    {
      num: "04",
      title: "Déploiement & Croissance",
      desc: "Lancement sans interruption de service, suivi des métriques SEO et accompagnement."
    }
  ];

  return (
    <section className="w-full py-32 px-4 md:px-8 bg-zinc-950 relative">
      <div className="max-w-5xl mx-auto flex flex-col gap-20">
        <div className="flex flex-col gap-6 items-center text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Une transition fluide, maîtrisée de bout en bout.
          </h2>
        </div>
        
        <div className="flex flex-col gap-8 md:gap-12 relative">
          <div className="hidden md:block absolute left-[39px] top-4 bottom-4 w-px bg-zinc-800" />
          
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 items-start"
            >
              <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 shadow-lg relative z-10 text-cyan-400 font-mono text-2xl font-bold">
                {step.num}
              </div>
              <div className="flex flex-col gap-3 pt-3">
                <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};