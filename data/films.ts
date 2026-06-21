export type FilmStatus = "available" | "coming-soon" | "archived";

export type Film = {
  id: string;
  slug: string;
  title: string;
  titleJa?: string;
  description: string;
  descriptionJa?: string;
  duration?: string;
  dropId?: string;
  companyName?: string;
  status: FilmStatus;
  publishedAt?: string;
  // YouTube / Vimeo embed URL — replace src in iframe
  // e.g. "https://www.youtube.com/embed/VIDEO_ID"
  embedUrl?: string | null;
  // For self-hosted vertical video in /public
  videoSrc?: string | null;
  thumbnail?: string | null;
  tags?: string[];
};

export const films: Film[] = [
  {
    id: "film-001",
    slug: "orientation-video",
    title: "New Employee Orientation",
    titleJa: "新入社員オリエンテーション",
    description:
      "A mandatory orientation video for all incoming employees. Running time: 3 minutes. Comprehension not required.",
    descriptionJa:
      "全新入社員への必須オリエンテーション動画です。上映時間：3分。理解は必須ではありません。",
    duration: "3:00",
    dropId: "drop-001",
    companyName: "Paper Company Inc.",
    status: "coming-soon",
    publishedAt: "TBD",
    embedUrl: null,
    videoSrc: null,
    thumbnail: null,
    tags: ["orientation", "internal", "HR"],
  },
  {
    id: "film-002",
    slug: "bankruptcy-announcement",
    title: "A Message from Our CEO",
    titleJa: "代表取締役からのメッセージ",
    description:
      "Our CEO addresses the company regarding recent developments. He appears to be reading from a piece of paper. The paper is blank.",
    descriptionJa:
      "最近の動向について、代表取締役が社員へ向けて話します。手元の紙を読んでいるようです。紙は白紙です。",
    duration: "2:30",
    dropId: "drop-001",
    companyName: "Paper Company Inc.",
    status: "coming-soon",
    publishedAt: "TBD",
    embedUrl: null,
    videoSrc: null,
    thumbnail: null,
    tags: ["CEO", "announcement", "bankruptcy"],
  },
];
