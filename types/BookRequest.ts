type BookRequest = {
  title: string;
  language: string;
  genre: string[];
  author: string[];
  bookFormat: string;
  seriesName: string | null;
  seriesPartNumber: number | null;
  fanficType: string | null;
  fandom: string[];
  universeName: string | null;
  synopsis: string | null;
};

export type { BookRequest };
