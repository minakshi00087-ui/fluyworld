export enum Genre {
  ACTION = 'Action',
  ROMANCE = 'Romance',
  FANTASY = 'Fantasy',
  HORROR = 'Horror',
  SCI_FI = 'Sci-Fi',
  SLICE_OF_LIFE = 'Slice of Life'
}

export enum ArtStyle {
  CLASSIC_MANGA = 'Classic Black & White Manga',
  MODERN_ANIME = 'Modern Anime Color',
  DARK_FANTASY = 'Dark Fantasy Sketch',
  CHIBI = 'Cute Chibi Style',
  WATERCOLOR = 'Soft Watercolor'
}

export enum StoryTone {
  EMOTIONAL = 'Emotional',
  DRAMATIC = 'Dramatic',
  FAST_PACED = 'Fast-paced',
  CINEMATIC = 'Cinematic'
}

export interface MangaPanel {
  id: string; // Unique ID for tracking image generation
  description: string; // Visual description for the artist (AI)
  dialogue: string; // The text content
  layoutHint?: 'wide' | 'tall' | 'square';
  imageUrl?: string; // Generated image URL
  isGeneratingImage?: boolean;
}

export interface MangaPage {
  pageNumber: number;
  panels: MangaPanel[];
}

export interface MangaScript {
  title: string;
  summary: string;
  pages: MangaPage[];
}

export interface GenerationOptions {
  genre: Genre;
  artStyle: ArtStyle;
  tone: StoryTone;
}