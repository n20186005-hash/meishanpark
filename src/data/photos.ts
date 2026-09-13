export type ParkPhoto = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  group: string;
};

export const PARK_PHOTOS: ParkPhoto[] = [
  {
    id: "plum-closeup",
    src: "/images/plum-blossom-closeup.jpg",
    alt: "嘉義梅山公園的白色梅花特寫，五瓣白花與綠色花萼沿枝排列",
    caption: "梅花特寫：五瓣白花與綠色花萼",
    group: "梅林與梅花",
  },
  { id: "plum-branch", src: "/images/plum-blossom-branch.jpg", group: "梅林與梅花", alt: "嘉義梅山公園梅枝上初開的白梅與花苞", caption: "初開階段的梅枝" },
  { id: "plum-season-1", src: "/images/plum-season-1.jpg", group: "梅林與梅花", alt: "嘉義梅山公園梅花季盛開的白色梅花枝條近景", caption: "梅花季枝條近景" },
  { id: "plum-season-2", src: "/images/plum-season-2.jpg", group: "梅林與梅花", alt: "嘉義梅山公園梅花季盛開的白色梅花枝條近景", caption: "梅花季枝條近景" },
  { id: "plum-season-3", src: "/images/plum-season-3.jpg", group: "梅林與梅花", alt: "嘉義梅山公園梅花季盛開的白色梅花枝條近景", caption: "梅花季枝條近景" },
  { id: "lookout-plum", src: "/images/lookout-plum-season.jpg", group: "梅林與梅花", alt: "梅花季從嘉義梅山公園瞭望台俯瞰梅林步道、梅山市區與遠山", caption: "花季的瞭望台俯瞰梅林與市區（2025年1月）" },
  { id: "phoenix-flower", src: "/images/phoenix-flower.jpg", group: "鳳凰花與樹屋", alt: "嘉義梅山公園鳳凰木枝頭盛開的橘紅色鳳凰花與羽狀綠葉", caption: "鳳凰木枝頭的橘紅色花冠（5–6月）" },
  { id: "phoenix-tree", src: "/images/phoenix-tree.jpg", group: "鳳凰花與樹屋", alt: "嘉義梅山公園高大的鳳凰木樹冠與枝葉", caption: "園區內高大的鳳凰木" },
  { id: "plum-grove", src: "/images/plum-grove.jpg", group: "梅林與梅花", alt: "嘉義梅山公園成片梅林的枝幹與步道", caption: "梅林步道一景" },
  { id: "main-walkway", src: "/images/main-walkway.jpg", group: "步道與園區", alt: "嘉義梅山公園主要步道與兩側植栽", caption: "園區主要步道" },
  { id: "trail-steps", src: "/images/trail-steps.jpg", group: "步道與園區", alt: "嘉義梅山公園的階梯步道與林蔭", caption: "穿梭林間的階梯步道" },
  { id: "trail-view", src: "/images/trail-view.jpg", group: "步道與園區", alt: "嘉義梅山公園步道沿途眺望的展望", caption: "步道沿途展望" },
  { id: "park-overview-1", src: "/images/hero-park-overview.jpg", group: "步道與園區", alt: "嘉義梅山公園的園區整體景觀", caption: "園區整體景觀" },
  { id: "park-overview-2", src: "/images/park-overview-2.jpg", group: "步道與園區", alt: "嘉義梅山公園另一角度的園區景觀", caption: "園區景觀（另一角度）" },
  { id: "park-panorama", src: "/images/park-panorama-2005.jpg", group: "步道與園區", alt: "2005年嘉義梅山公園全景", caption: "2005年的園區全景" },
  { id: "guide-map", src: "/images/onsite-guide-map.jpg", group: "導覽解說設施", alt: "嘉義梅山公園園區導覽地圖解說牌", caption: "園區導覽地圖" },
  { id: "peaks-board", src: "/images/peaks-guide-board.jpg", group: "導覽解說設施", alt: "嘉義梅山公園周邊山峰展望解說牌", caption: "周邊山峰展望解說牌" },
  { id: "literary-monument", src: "/images/literary-trail-monument.jpg", group: "導覽解說設施", alt: "嘉義梅山公園文學步道紀念碑", caption: "文學步道紀念碑" },
];
