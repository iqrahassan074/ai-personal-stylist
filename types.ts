export interface Analysis {
  bodyType: string;
  seasonalColorPalette: string;
  skinToneDescription: string;
  styleKeywords: string[];
}

export interface Outfit {
  name: string; // A catchy title for the look
  top: string;
  bottom: string;
  outerwear?: string;
  shoes: string;
  accessories: string[];
  colors: string[];
  patterns: string[];
  occasion: string;
  stylingTips: string; // Renamed from virtualAvatarSuggestion for broader utility
}

export interface StylistResponse {
  analysis: Analysis;
  outfits: Outfit[];
}
