export interface Video {
  podcastName: string;
  episode: string;
  videoId: string;
  cover: string;
  link: string;
  categories: string[];
}

export type VideosByCategory = Record<string, Video[]>;
