import type { Video } from "../models/video-model";

const videos: Video[] = [
  {
    podcastName: "Estudos Esotéricos",
    episode: "Introdução a Eliphas Levi e a Magia Dogmática",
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
    podcastName: "Biblioteca Hermética",
    episode: "Hermetismo Prático: Corpus Hermeticum e a Tradição Ocidental",
    videoId: "ghi789rst",
    cover: "https://i.ytimg.com/vi/ghi789rst/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=ghi789rst",
    categories: [
      "hermetismo",
      "tradições esotéricas ocidentais",
      "filosofia",
      "misticismo"
    ]
  },
  {
    podcastName: "Arcanum Podcast",
    episode: "Crowley, a Vontade Verdadeira e os Graus Iniciáticos",
    videoId: "jkl012mno",
    cover: "https://i.ytimg.com/vi/jkl012mno/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=jkl012mno",
    categories: ["thelema", "ocultismo", "iniciação", "filosofia oculta"]
  },
  {
    podcastName: "Estudos Esotéricos",
    episode: "Tarot, Cabala e Correspondências na Alta Magia",
    videoId: "pqr345stu",
    cover: "https://i.ytimg.com/vi/pqr345stu/maxresdefault.jpg",
    link: "https://www.youtube.com/watch?v=pqr345stu",
    categories: ["cabala", "magia", "simbolismo", "esoterismo ocidental"]
  }
];

export const getAllVideos = (): Video[] => videos;
