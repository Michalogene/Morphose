"use client";

import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 md:px-8">
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/20 to-black z-0 pointer-events-none" />
      
      <div className="z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-8">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter"
        >
          Transformez votre <br />
          <span className="text-zinc-400">présence digitale.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-zinc-400 max-w-2xl"
        >
          Nous redéfinissons les standards du web pour les entreprises exigeantes. 
          Design premium, performances inégalées et SEO sur-mesure.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 mt-8"
        >
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-colors">
            Démarrer un projet
          </button>
          <button className="px-8 py-4 bg-transparent border border-zinc-800 rounded-full font-medium hover:bg-zinc-900 transition-colors">
            Découvrir nos services
          </button>
        </motion.div>
      </div>
    </section>
  );
};