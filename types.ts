export interface BrandInput {
  name: string;
  industry: string;
  description: string;
  targetAudience: string;
}

export interface BrandAnalysis {
  archetype: string;
  keyCharacteristics: string[];
  visualIdentityKeywords: string[];
  tone: string;
}

export interface DesignConcept {
  conceptName: string;
  narrative: string;
  style: string; // e.g. "Minimalist", "Traditional"
  colorPalette: string[];
  materials: string[];
  layoutZones: {
    zoneName: string;
    purpose: string;
    designElement: string;
  }[];
  decorSuggestions: string[];
  generatedImage?: string;
}

export interface GeneratedProposal {
  analysis: BrandAnalysis;
  concepts: DesignConcept[];
}

export enum Holiday {
  Christmas = "Christmas",
  LunarNewYear = "Lunar New Year",
  ValentinesDay = "Valentine's Day",
  SummerSolstice = "Summer Solstice",
  Halloween = "Halloween",
  CyberPunkFuture = "Cyberpunk Future (Concept)"
}