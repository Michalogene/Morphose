"use client";

import { motion } from "framer-motion";

export const TrustSection = () => {
  return (
    <section className="w-full py-32 px-4 md:px-8 bg-black relative border-t border-zinc-900">
      <div className="max-w-6xl mx-auto flex flex-col gap-24">
        <div className="flex flex-col gap-6 items-center text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Ils ont franchi le cap. Les résultats parlent d&apos;eux-mêmes.
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 md:p-12 rounded-[2rem] bg-zinc-900/50 border border-zinc-800 relative"
          >
            <div className="text-6xl text-cyan-500/20 absolute top-8 left-8 font-serif leading-none">&quot;</div>
            <div className="relative z-10 flex flex-col gap-8">
              <p className="text-xl md:text-2xl text-zinc-300 leading-relaxed italic">
                Depuis la refonte intégrale par Morphose, notre taux de conversion a doublé et nous sommes premiers sur notre mot-clé principal. Le design est enfin à la hauteur du service que nous délivrons à nos clients.
              </p>
              <div>
                <p className="text-white font-bold text-lg">Jean-Marc T.</p>
                <p className="text-zinc-500">CEO d&apos;un cabinet de conseil</p>
              </div>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { value: "+150%", label: "Trafic organique en moyenne" },
              { value: "< 1s", label: "Temps de chargement" },
              { value: "100%", label: "Clients satisfaits", colSpan: true }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-3xl bg-zinc-950 border border-zinc-800 flex flex-col items-center justify-center text-center gap-2 ${stat.colSpan ? 'sm:col-span-2' : ''}`}
              >
                <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500">
                  {stat.value}
                </div>
                <div className="text-zinc-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};