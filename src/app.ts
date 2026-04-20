import type { IncomingMessage, ServerResponse } from "node:http";
import {
  getEpisodesByPodcastController,
  getVideosByCategoryController
} from "./controllers/videos-controller";

const DEFAULT_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS"
};

const sendJson = (
  response: ServerResponse,
  statusCode: number,
  payload: unknown
): void => {
  response.writeHead(statusCode, DEFAULT_HEADERS);
  response.end(JSON.stringify(payload, null, 2));
};

export const app = (
  request: IncomingMessage,
  response: ServerResponse
): void => {
  const baseUrl = `http://${request.headers.host ?? "localhost"}`;
  const requestUrl = new URL(request.url ?? "/", baseUrl);
  const { pathname, searchParams } = requestUrl;

  if (request.method === "OPTIONS") {
    response.writeHead(204, DEFAULT_HEADERS);
    response.end();
    return;
  }

  if (request.method !== "GET") {
    sendJson(response, 405, {
      message: "Method not allowed"
    });
    return;
  }

  if (pathname === "/list") {
    getVideosByCategoryController(response);
    return;
  }

  if (pathname === "/episode") {
    const podcastName = searchParams.get("podcastName");

    getEpisodesByPodcastController(response, podcastName);
    return;
  }

  sendJson(response, 404, {
    message: "Route not found"
  });
};
