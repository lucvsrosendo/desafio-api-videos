import type { ServerResponse } from "node:http";
import {
  findEpisodesByPodcastName,
  listVideosGroupedByCategory
} from "../services/videos-service";

const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS"
};

const sendResponse = (
  response: ServerResponse,
  statusCode: number,
  payload: unknown
): void => {
  response.writeHead(statusCode, JSON_HEADERS);
  response.end(JSON.stringify(payload, null, 2));
};

export const getVideosByCategoryController = (
  response: ServerResponse
): void => {
  const videosByCategory = listVideosGroupedByCategory();

  sendResponse(response, 200, {
    endpoint: "/list",
    totalCategories: Object.keys(videosByCategory).length,
    data: videosByCategory
  });
};

export const getEpisodesByPodcastController = (
  response: ServerResponse,
  podcastName: string | null
): void => {
  if (!podcastName) {
    sendResponse(response, 400, {
      message: "The query param 'podcastName' is required"
    });
    return;
  }

  const episodes = findEpisodesByPodcastName(podcastName);

  sendResponse(response, 200, {
    endpoint: `/episode?podcastName=${encodeURIComponent(podcastName)}`,
    total: episodes.length,
    data: episodes
  });
};
