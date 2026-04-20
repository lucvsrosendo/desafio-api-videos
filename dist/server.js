"use strict";

// src/server.ts
var import_node_http = require("http");

// src/repositories/videos-repository.ts
var videos = [
  {
    podcastName: "Estudos Esot\xE9ricos",
    episode: "Introdu\xE7\xE3o a Eliphas Levi e a Magia Dogm\xE1tica",
    videoId: "abc123xyz",
    cover: "https://i.ytimg.com/vi/abc123xyz/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=abc123xyz",
    categories: ["ocultismo", "filosofia oculta", "magia"]
  },
  {
    podcastName: "Conhecimento Oculto",
    episode: "A Lei de Thelema e O Livro da Lei de Aleister Crowley",
    videoId: "def456uvw",
    cover: "https://i.ytimg.com/vi/def456uvw/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=def456uvw",
    categories: [
      "thelema",
      "esoterismo ocidental",
      "espiritualidade",
      "simbolismo"
    ]
  },
  {
    podcastName: "Biblioteca Herm\xE9tica",
    episode: "Hermetismo Pr\xE1tico: Corpus Hermeticum e a Tradi\xE7\xE3o Ocidental",
    videoId: "ghi789rst",
    cover: "https://i.ytimg.com/vi/ghi789rst/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=ghi789rst",
    categories: [
      "hermetismo",
      "tradi\xE7\xF5es esot\xE9ricas ocidentais",
      "filosofia",
      "misticismo"
    ]
  },
  {
    podcastName: "Arcanum Podcast",
    episode: "Crowley, a Vontade Verdadeira e os Graus Inici\xE1ticos",
    videoId: "jkl012mno",
    cover: "https://i.ytimg.com/vi/jkl012mno/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=jkl012mno",
    categories: ["thelema", "ocultismo", "inicia\xE7\xE3o", "filosofia oculta"]
  },
  {
    podcastName: "Estudos Esot\xE9ricos",
    episode: "Tarot, Cabala e Correspond\xEAncias na Alta Magia",
    videoId: "pqr345stu",
    cover: "https://i.ytimg.com/vi/pqr345stu/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pqr345stu",
    categories: ["cabala", "magia", "simbolismo", "esoterismo ocidental"]
  }
];
var getAllVideos = () => videos;

// src/services/videos-service.ts
var listVideosGroupedByCategory = () => {
  const videos2 = getAllVideos();
  return videos2.reduce((accumulator, video) => {
    video.categories.forEach((category) => {
      if (!accumulator[category]) {
        accumulator[category] = [];
      }
      accumulator[category].push(video);
    });
    return accumulator;
  }, {});
};
var findEpisodesByPodcastName = (podcastName) => {
  const normalizedPodcastName = podcastName.trim().toLowerCase();
  return getAllVideos().filter(
    (video) => video.podcastName.toLowerCase().includes(normalizedPodcastName)
  );
};

// src/controllers/videos-controller.ts
var JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS"
};
var sendResponse = (response, statusCode, payload) => {
  response.writeHead(statusCode, JSON_HEADERS);
  response.end(JSON.stringify(payload, null, 2));
};
var getVideosByCategoryController = (response) => {
  const videosByCategory = listVideosGroupedByCategory();
  sendResponse(response, 200, {
    endpoint: "/list",
    totalCategories: Object.keys(videosByCategory).length,
    data: videosByCategory
  });
};
var getEpisodesByPodcastController = (response, podcastName) => {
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

// src/app.ts
var DEFAULT_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS"
};
var sendJson = (response, statusCode, payload) => {
  response.writeHead(statusCode, DEFAULT_HEADERS);
  response.end(JSON.stringify(payload, null, 2));
};
var app = (request, response) => {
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

// src/server.ts
var PORT = Number(process.env.PORT ?? 3333);
var server = (0, import_node_http.createServer)(app);
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
