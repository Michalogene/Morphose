"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="w-full py-32 px-4 md:px-8 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-12 md:p-16 rounded-[2.5rem] bg-zinc-900 border border-zinc-800 flex flex-col items-center text-center gap-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/10 blur-[80px] rounded-full" />

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white z-10">
            Prêt pour votre métamorphose digitale ?
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-2xl z-10">
            Ne laissez plus vos concurrents prendre l&apos;avantage. Offrez à votre entreprise la vitrine haut de gamme qu&apos;elle mérite.
          </p>
          
          <div className="flex flex-col items-center gap-4 mt-4 z-10">
            <button className="flex items-center gap-2 px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.15)] group">
              Démarrer mon projet de refonte
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <span className="text-sm font-medium text-zinc-500 uppercase tracking-widest mt-2">
              Audit gratuit. Sans engagement.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};