import React, { useState } from 'react';
import { Camera, X, Sparkles, UploadCloud } from 'lucide-react';

interface InputFormProps {
  onSubmit: (image: string, style: string, occasion: string, budget: string, gender: string, season: string) => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [style, setStyle] = useState('');
  const [occasion, setOccasion] = useState('');
  const [budget, setBudget] = useState('Moderate');
  const [gender, setGender] = useState('Feminine');
  const [season, setSeason] = useState('Current Season');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        const base64Data = result.split(',')[1];
        setImageBase64(base64Data);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setImagePreview(null);
    setImageBase64(null);
    // Reset file input value if needed, though state drive logic handles the UI
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (imageBase64) {
      onSubmit(imageBase64, style, occasion, budget, gender, season);
    }
  };

  const seasons = ['Spring', 'Summer', 'Autumn', 'Winter', 'Transitional'];
  const budgets = ['Thrifty ($)', 'Moderate ($$)', 'Investment ($$$)', 'Luxury ($$$$)'];

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto glass-panel p-8 md:p-12 rounded-3xl shadow-xl border border-white/50 relative overflow-hidden">
      
      {/* Decorative gradient blob */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-stone-200/50 rounded-full blur-3xl -z-10 -translate-y-1/2 translate-x-1/2"></div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Left Column: Image */}
        <div className="md:col-span-5 space-y-4">
          <label className="block text-xs font-bold text-stone-500 tracking-widest uppercase mb-2">
            Analysis Photo
          </label>
          
          {!imagePreview ? (
            <label className="relative border border-stone-300 border-dashed rounded-2xl bg-stone-50/50 hover:bg-stone-50 transition-all group h-80 flex flex-col items-center justify-center cursor-pointer overflow-hidden">
              <input 
                type="file" 
                accept="image/png, image/jpeg, image/jpg, image/webp" 
                onChange={handleImageChange} 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-50"
              />
              <div className="absolute inset-0 bg-stone-100 opacity-0 group-hover:opacity-100 transition-opacity z-10"></div>
              
              <div className="z-20 flex flex-col items-center text-center p-6 transition-transform duration-300 group-hover:-translate-y-1">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4 pointer-events-none">
                  <Camera className="w-6 h-6 text-stone-800" />
                </div>
                <p className="text-stone-900 font-serif font-medium text-lg pointer-events-none">Upload Full Body Photo</p>
                <p className="text-stone-500 text-xs mt-2 max-w-[200px] pointer-events-none">
                  For best results, use good lighting and a clear view of your silhouette.
                </p>
              </div>
            </label>
          ) : (
            <div className="relative rounded-2xl overflow-hidden shadow-lg h-80 bg-stone-100 group">
              <img 
                src={imagePreview} 
                alt="User preview" 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors"></div>
              <button
                type="button"
                onClick={clearImage}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur text-stone-900 p-2 rounded-full hover:bg-white transition-all shadow-sm transform hover:rotate-90 duration-300 z-50"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right Column: Details */}
        <div className="md:col-span-7 flex flex-col gap-6">
          
          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-500 tracking-widest uppercase">
                Gender Fit
              </label>
              <div className="flex bg-stone-100 p-1 rounded-lg">
                {['Feminine', 'Masculine', 'Neutral'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGender(g)}
                    className={`flex-1 py-2 text-xs font-medium rounded-md transition-all ${
                      gender === g ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-700'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-500 tracking-widest uppercase">
                Season
              </label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-white/50 focus:bg-white focus:ring-1 focus:ring-stone-800 focus:border-stone-800 outline-none transition-all text-sm appearance-none"
              >
                {seasons.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-500 tracking-widest uppercase">
                Occasion
              </label>
              <input
                type="text"
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                placeholder="e.g. Gallery Opening"
                className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-white/50 focus:bg-white focus:ring-1 focus:ring-stone-800 focus:border-stone-800 outline-none transition-all text-sm"
                required
              />
            </div>
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-stone-500 tracking-widest uppercase">
                Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-stone-200 bg-white/50 focus:bg-white focus:ring-1 focus:ring-stone-800 focus:border-stone-800 outline-none transition-all text-sm"
              >
                {budgets.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>

          <div className="space-y-1.5 flex-grow">
            <label className="block text-xs font-bold text-stone-500 tracking-widest uppercase">
              Style Inspiration
            </label>
            <textarea
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              placeholder="Describe your desired look... (e.g., 'Minimalist scandi, loves oversized blazers, neutral tones only')"
              className="w-full h-full min-h-[120px] px-4 py-3 rounded-lg border border-stone-200 bg-white/50 focus:bg-white focus:ring-1 focus:ring-stone-800 focus:border-stone-800 outline-none transition-all text-sm resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={!imageBase64 || isLoading}
            className={`w-full py-4 rounded-xl font-serif font-bold text-lg flex items-center justify-center gap-3 transition-all transform shadow-lg relative overflow-hidden group
              ${!imageBase64 || isLoading 
                ? 'bg-stone-300 text-stone-500 cursor-not-allowed' 
                : 'bg-stone-900 text-white hover:bg-black hover:scale-[1.01]'
              }`}
          >
            {isLoading ? (
              <>
                <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]"></div>
                <span className="flex items-center gap-2 relative z-10">
                  <Sparkles className="animate-spin h-5 w-5" />
                  Analyzing Profile...
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-yellow-500 group-hover:rotate-12 transition-transform" />
                Generate Curated Looks
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
};