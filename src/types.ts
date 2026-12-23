export interface ProfileMeta {
  id: number;
  display_name: string;
  tagline: string;
  marathi_badge: string;
  bio: string;
  instagram_handle: string;
  location_label: string;
  book_title: string;
  book_author: string;
  book_platform: string;
  book_breadcrumb: string;
  book_snippet: string;
  book_price: string;
  book_rating: string;
  book_reviews_count: number;
  book_shipping_note: string;
  book_image_url: string;
  updated_at?: string;
}

export type GameCategory = 'Pokemon' | 'Shooter' | 'Open World' | 'Racing' | 'Action & Stealth';
export type GameStatus = 'Completed' | 'Playing' | 'Wishlist';

export interface Game {
  id: number;
  title: string;
  category: GameCategory | string;
  sub_type: string;
  franchise: string;
  platform: string;
  release_year: number | null;
  status: GameStatus | string;
  rating: number | null;
  is_favorite: boolean;
  notes: string;
  accent_color: string;
  created_at?: string;
}

export interface FootballEntry {
  id: number;
  title: string;
  entry_type: 'Strength' | 'Position' | 'Drill' | 'Match Note' | 'Highlight' | string;
  summary: string;
  intensity: 'Casual' | 'Competitive' | 'Core' | string;
  created_at?: string;
}

export interface GuestbookPost {
  id: number;
  author_name: string;
  topic_tag: 'Shoutout' | 'Book' | 'Pokémon' | 'Gaming' | 'Soccer' | string;
  message: string;
  cheers: number;
  created_at?: string;
}
