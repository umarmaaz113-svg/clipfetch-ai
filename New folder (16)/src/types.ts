export interface Video {
  id: string;
  source: 'pexels' | 'pixabay';
  url: string;
  thumbnail: string;
  duration: number;
  width: number;
  height: number;
  user: string;
  user_url: string;
}

export interface UserProfile {
  id: string;
  email: string;
  plan: 'free' | 'pro';
}

export type AppState = 'idle' | 'searching' | 'fetching' | 'bundling' | 'error';
