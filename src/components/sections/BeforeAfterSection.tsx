"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export const BeforeAfterSection = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(0, Math.min(touch.clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  return (
    <section className="w-full py-32 px-4 md:px-8 bg-black relative">
      <div className="max-w-5xl mx-auto flex flex-col gap-16 text-center">
        <div className="flex flex-col gap-6 items-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            L&apos;Effet Morphose.
          </h2>
        </div>
        
        <div 
          className="relative w-full aspect-video rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 cursor-ew-resize touch-none" 
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
        >
          {/* Avant */}
          <div className="absolute inset-0 p-8 flex flex-col bg-zinc-800">
             <div className="h-full border-4 border-dashed border-zinc-600 rounded-xl flex items-center justify-center bg-zinc-700/50">
               <span className="text-zinc-400 font-mono text-2xl font-bold uppercase tracking-widest opacity-50">Avant : Site 2010</span>
             </div>
          </div>
          
          {/* Après */}
          <div 
            className="absolute inset-0 bg-black p-8 flex flex-col overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
             <div className="h-full border border-zinc-800 rounded-xl flex items-center justify-center bg-gradient-to-br from-zinc-900 to-black relative overflow-hidden shadow-[inset_0_0_100px_rgba(0,255,255,0.05)]">
               <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[100px]" />
               <span className="text-white font-sans text-2xl font-light tracking-widest uppercase">Après : Premium</span>
             </div>
          </div>
          
          {/* Slider Line */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(255,255,255,0.5)]"
            style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg">
              <MoveHorizontal className="text-black w-5 h-5" />
            </div>
          </div>
        </div>
        
        <p className="text-zinc-500 font-medium uppercase tracking-widest text-sm">
          Glissez pour voir la transformation
        </p>
      </div>
    </section>
  );
};