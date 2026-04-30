"use client";

import { motion } from "framer-motion";

export const HeroSection = () => {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4 md:px-8 bg-zinc-950">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-cyan-500/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[300px] bg-yellow-500/5 blur-[100px] rounded-full mix-blend-screen" />
      </div>
      
      <div className="z-10 max-w-5xl mx-auto flex flex-col items-center text-center gap-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm text-cyan-400 text-sm font-medium tracking-wide uppercase"
        >
          L&apos;AGENCE DE REFONTE PREMIUM
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white"
        >
          Ne laissez plus un site obsolète <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-500">freiner votre croissance.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-zinc-400 max-w-3xl"
        >
          Nous transformons les sites lents, mal référencés et datés en machines de conversion premium, performantes et optimisées pour Google.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 mt-8"
        >
          <button className="px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Demander un audit gratuit
          </button>
          <button className="px-8 py-4 bg-zinc-900/50 backdrop-blur-md border border-zinc-800 text-white rounded-full font-medium hover:bg-zinc-800 transition-colors">
            Découvrir nos réalisations
          </button>
        </motion.div>
      </div>
    </section>
  );
};