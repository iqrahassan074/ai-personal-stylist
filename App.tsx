import React, { useState, useRef } from 'react';
import { InputForm } from './components/InputForm';
import { OutfitCard } from './components/OutfitCard';
import { generateOutfitRecommendations } from './services/geminiService';
import { StylistResponse } from './types';
import { ArrowLeft, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<StylistResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleFormSubmit = async (
    imageBase64: string, 
    style: string, 
    occasion: string, 
    budget: string,
    gender: string,
    season: string
  ) => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateOutfitRecommendations(imageBase64, style, occasion, budget, gender, season);
      setResponse(data);
      // Slight delay to allow render before scrolling
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err: any) {
      setError(err.message || "Something went wrong while generating styles.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResponse(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-24 relative">
      
      {/* Abstract Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-stone-200/40 blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-stone-200/40 blur-[100px]" />
      </div>

      {/* Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${response ? 'bg-white/80 backdrop-blur-lg border-b border-stone-100' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
         
          <div
           className="flex items-center gap-0 cursor-pointer group"
            onClick={reset}
            >
            <img
            src="/style.png"          
            alt="Logo"
            className="w-20 h-20 object-contain rounded-xl group-hover:scale-105 transition-transform"
            />

            <h1 className="font-serif text-2xl font-bold tracking-tight text-stone-900">
            VogaAI
           </h1>
          </div>

          {response && (
             <button 
               onClick={reset}
               className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-full flex items-center gap-2 transition-all"
             >
               <ArrowLeft className="w-4 h-4" /> New Session
             </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        
        {/* Error State */}
        {error && (
          <div className="max-w-3xl mx-auto mb-8 bg-red-50 border border-red-100 text-red-800 px-6 py-4 rounded-2xl flex items-start gap-3 shadow-sm animate-fade-in">
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
            <div>
              <h3 className="font-bold font-serif">Styling Service Unavailable</h3>
              <p className="text-sm mt-1 text-red-700/80">{error}</p>
            </div>
          </div>
        )}

        {!response ? (
          /* Input View */
          <div className="flex flex-col items-center animate-fade-in">
            <div className="text-center max-w-3xl mb-12 space-y-6">
              <span className="inline-block py-1 px-3 rounded-full bg-stone-100 border border-stone-200 text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">
                AI-Powered Personal Styling
              </span>
              <h2 className="text-5xl md:text-7xl font-serif font-medium text-stone-900 leading-[1.1] tracking-tight">
                Curate your <br/>
                <span className="italic relative pr-4">
                  signature look
                  <span className="absolute -bottom-2 left-0 w-full h-1 bg-yellow-500/30"></span>
                </span>
              </h2>
              <p className="text-lg md:text-xl text-stone-500 font-light max-w-2xl mx-auto leading-relaxed">
                Upload a photo to receive a comprehensive body & color analysis, followed by three editorial-quality outfit recommendations tailored just for you.
              </p>
            </div>
            
            <InputForm onSubmit={handleFormSubmit} isLoading={loading} />
            
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12 text-center max-w-4xl mx-auto">
              {[
                { title: "Smart Analysis", desc: "Detects body shape & skin undertones" },
                { title: "Trend Alignment", desc: "Harmonizes personal style with current fashion" },
                { title: "Shoppable Curation", desc: "Detailed item breakdowns with search links" }
              ].map((feature, i) => (
                <div key={i} className="space-y-2 group cursor-default">
                  <div className="w-12 h-1 bg-stone-200 mx-auto mb-4 group-hover:bg-stone-900 group-hover:w-16 transition-all duration-500"></div>
                  <h4 className="font-serif font-bold text-lg text-stone-900">{feature.title}</h4>
                  <p className="text-sm text-stone-500">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Results View */
          <div ref={resultsRef} className="animate-slide-up space-y-16">
            
            {/* Analysis Section */}
            <div className="bg-stone-900 text-stone-50 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <Sparkles className="w-6 h-6 text-yellow-500" />
                  <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-stone-400">Profile Analysis</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                   <div className="space-y-2">
                     <p className="text-stone-400 text-sm font-medium">Body Silhouette</p>
                     <p className="text-2xl font-serif text-white">{response.analysis.bodyType}</p>
                   </div>
                   <div className="space-y-2">
                     <p className="text-stone-400 text-sm font-medium">Seasonal Palette</p>
                     <p className="text-2xl font-serif text-white">{response.analysis.seasonalColorPalette}</p>
                   </div>
                   <div className="space-y-2 lg:col-span-2">
                     <p className="text-stone-400 text-sm font-medium">Style Signatures</p>
                     <div className="flex flex-wrap gap-2 mt-2">
                       {response.analysis.styleKeywords.map((kw, i) => (
                         <span key={i} className="px-3 py-1 rounded-full border border-stone-700 bg-stone-800/50 text-sm text-stone-300">
                           {kw}
                         </span>
                       ))}
                     </div>
                   </div>
                </div>
                
                <div className="mt-8 pt-8 border-t border-stone-800">
                  <p className="text-stone-400 text-sm leading-relaxed max-w-3xl">
                    <span className="text-yellow-500 font-bold mr-2">Analyst Note:</span>
                    {response.analysis.skinToneDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Outfits Grid */}
            <div>
               <h3 className="text-3xl font-serif font-bold text-stone-900 mb-8 text-center">Your Curated Collection</h3>
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                {response.outfits.map((outfit, index) => (
                  <div key={index} className="opacity-0 animate-slide-up" style={{ animationDelay: `${index * 200 + 300}ms`, animationFillMode: 'forwards' }}>
                    <OutfitCard outfit={outfit} index={index} />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-center pt-8">
              <button 
                onClick={reset}
                className="group flex items-center gap-3 px-8 py-4 bg-white border border-stone-200 rounded-full font-medium text-stone-900 hover:bg-stone-50 hover:border-stone-300 transition-all shadow-sm hover:shadow-md"
              >
                <RefreshCw className="w-4 h-4 text-stone-400 group-hover:rotate-180 transition-transform duration-500" />
                Generate New Styles
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200 py-12 mt-12 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="font-serif text-xl font-bold text-stone-900 mb-2">Lumina Stylist</p>
          <p className="text-stone-500 text-sm">
            AI-Generated Fashion Recommendations. Style advice is generated by AI and should be used for inspiration.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
