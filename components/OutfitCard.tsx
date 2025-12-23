import React from 'react';
import { Outfit } from '../types';
import { ExternalLink, Tag } from 'lucide-react';

interface OutfitCardProps {
  outfit: Outfit;
  index: number;
}

export const OutfitCard: React.FC<OutfitCardProps> = ({ outfit, index }) => {
  
  const searchUrl = (query: string) => 
    `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=shop`;

  const renderItem = (label: string, value: string) => {
    if (!value) return null;
    return (
      <div className="group relative">
        <dt className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-1">{label}</dt>
        <dd className="text-sm text-stone-800 leading-relaxed border-l-2 border-stone-100 pl-3 group-hover:border-stone-900 transition-colors duration-300">
          {value}
          <a 
            href={searchUrl(value)} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex opacity-0 group-hover:opacity-100 ml-2 text-stone-400 hover:text-stone-900 transition-all items-center"
            title="Shop similar items"
          >
            <ExternalLink className="w-3 h-3" />
          </a>
        </dd>
      </div>
    );
  };

  return (
    <article className="bg-white flex flex-col h-full rounded-[2rem] overflow-hidden shadow-xl shadow-stone-200/50 hover:shadow-2xl hover:shadow-stone-300/50 transition-all duration-500 border border-stone-100 group">
      
      {/* Header / Title */}
      <div className="p-8 pb-4 relative bg-gradient-to-b from-stone-50 to-white">
        <div className="absolute top-0 right-0 p-6 opacity-10 font-serif text-8xl font-bold leading-none select-none pointer-events-none">
          0{index + 1}
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
              {outfit.occasion}
            </span>
          </div>
          <h3 className="font-serif text-2xl lg:text-3xl font-bold text-stone-900 leading-tight mb-2">
            {outfit.name}
          </h3>
          <div className="flex flex-wrap gap-2 mt-4">
             {outfit.colors.map((color, i) => (
               <span key={i} className="flex items-center gap-1.5 text-xs font-medium text-stone-600 bg-stone-50 px-2 py-1 rounded border border-stone-100">
                 <div className="w-2 h-2 rounded-full bg-stone-400" style={{ backgroundColor: color.toLowerCase() }}></div>
                 {color}
               </span>
             ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-8 py-6 space-y-6 flex-grow">
        <div className="space-y-5">
          {renderItem("Top Layer", outfit.top)}
          {renderItem("Bottom Layer", outfit.bottom)}
          {outfit.outerwear && renderItem("Outerwear", outfit.outerwear)}
          {renderItem("Footwear", outfit.shoes)}
          
          <div>
            <dt className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-2 flex items-center gap-2">
              <Tag className="w-3 h-3" /> Accessories
            </dt>
            <div className="flex flex-wrap gap-2">
              {outfit.accessories.map((acc, i) => (
                <a 
                  key={i}
                  href={searchUrl(acc)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs bg-stone-50 text-stone-700 px-3 py-1.5 rounded-lg border border-stone-100 hover:border-stone-300 hover:bg-white transition-all cursor-pointer"
                >
                  {acc}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stylist Note Footer */}
      <div className="mt-auto bg-stone-900 p-8 text-stone-300 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-600 via-yellow-400 to-yellow-600 opacity-30"></div>
        <h4 className="font-serif text-lg text-white mb-2 italic">Stylist's Note</h4>
        <p className="text-sm font-light leading-relaxed text-stone-400">
          {outfit.stylingTips}
        </p>
      </div>
    </article>
  );
};
