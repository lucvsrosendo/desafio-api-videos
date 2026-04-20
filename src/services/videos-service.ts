import { getAllVideos } from "../repositories/videos-repository";
import type { Video, VideosByCategory } from "../models/video-model";

export const listVideosGroupedByCategory = (): VideosByCategory => {
  const videos = getAllVideos();

  return videos.reduce<VideosByCategory>((accumulator, video) => {
    video.categories.forEach((category) => {
      if (!accumulator[category]) {
        accumulator[category] = [];
      }

      accumulator[category].push(video);
    });

    return accumulator;
  }, {});
};

export const findEpisodesByPodcastName = (podcastName: string): Video[] => {
  const normalizedPodcastName = podcastName.trim().toLowerCase();

  return getAllVideos().filter((video) =>
    video.podcastName.toLowerCase().includes(normalizedPodcastName)
  );
};
